import { createRequire } from 'node:module';
import { existsSync, realpathSync } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';
import { tmpdir } from 'node:os';

/** Sharp is CJS (`export =`); load via createRequire for reliable ESM use. */
const require = createRequire(import.meta.url);
const sharp = require('sharp') as typeof import('sharp');
import { executeJsxHeavy } from '../executor/jsx-runner.js';
import { buildDomMap, type AnnotationItem } from './grounding.js';
import {
  formatAbortMessage,
  guardDiagnostics,
  runOcclusionGuard,
} from './occlusion-guard.js';

const EXPORT_JSX = `
var preflight = preflightChecks();
if (preflight) {
  writeResultFile(RESULT_PATH, preflight);
} else {
  try {
    var params = readParamsFile(PARAMS_PATH);
    var doc = app.activeDocument;
    var abIdx = (params.artboard_index !== undefined) ? params.artboard_index : doc.artboards.getActiveArtboardIndex();
    doc.artboards.setActiveArtboardIndex(abIdx);
    var ab = doc.artboards[abIdx].artboardRect;
    var abLeft = ab[0], abTop = ab[1], abRight = ab[2], abBottom = ab[3];
    var w = abRight - abLeft;
    var h = abTop - abBottom;
    var scale = params.scale || 1;
    var outPath = params.output_path;
    var opts = new ExportOptionsPNG24();
    opts.antiAliasing = true;
    opts.transparency = true;
    opts.artBoardClipping = true;
    opts.horizontalScale = scale * 100;
    opts.verticalScale = scale * 100;
    var f = new File(outPath);
    doc.exportFile(f, ExportType.PNG24, opts);
    var items = [];
    function walk(container, depth) {
      if (depth > 8) return;
      for (var i = 0; i < container.pageItems.length; i++) {
        var item = container.pageItems[i];
        try {
          if (item.hidden) continue;
          var gb = item.geometricBounds;
          var cx = (gb[0] + gb[2]) / 2;
          var cy = (gb[1] + gb[3]) / 2;
          if (cx < abLeft || cx > abRight || cy > abBottom || cy > abTop) continue;
          var uuid = ensureUUID(item);
          var mcpId = "";
          try {
            var note = item.note || "";
            var m = note.match(/@mcp:id=([^\\s@]+)/);
            if (m) mcpId = m[1];
          } catch (e2) {}
          items.push({
            id: mcpId || uuid,
            uuid: uuid,
            name: item.name || "",
            type: getItemType(item),
            bounds: {
              left: gb[0] - abLeft,
              top: abTop - gb[1],
              width: gb[2] - gb[0],
              height: gb[1] - gb[3]
            }
          });
        } catch (e) {}
        if (item.typename === "GroupItem") walk(item, depth + 1);
      }
    }
    for (var li = 0; li < doc.layers.length; li++) {
      walk(doc.layers[li], 0);
    }
    writeResultFile(RESULT_PATH, {
      output_path: outPath,
      width: Math.round(w * scale),
      height: Math.round(h * scale),
      artboard_index: abIdx,
      items: items
    });
  } catch (e) {
    writeResultFile(RESULT_PATH, { error: true, message: e.message || String(e) });
  }
}
`;

export interface ClipBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PreviewResult {
  imageBase64: string;
  mimeType: string;
  annotationMap: AnnotationItem[];
  domMap: ReturnType<typeof buildDomMap>;
  width: number;
  height: number;
  outputPath: string;
  clipBox?: ClipBox;
  diagnostics: Record<string, unknown>;
  warnings: string[];
}

type Bounds = AnnotationItem['bounds'];

/** Scale artboard-space bounds to export pixel space (single application). */
export function scaleBounds(bounds: Bounds, scale: number): Bounds {
  return {
    left: bounds.left * scale,
    top: bounds.top * scale,
    width: bounds.width * scale,
    height: bounds.height * scale,
  };
}

/** Intersect bounds with clip_box; returns clip-local coords or null if disjoint. */
export function clipBounds(bounds: Bounds, clip: ClipBox): Bounds | null {
  const x0 = Math.max(bounds.left, clip.x);
  const y0 = Math.max(bounds.top, clip.y);
  const x1 = Math.min(bounds.left + bounds.width, clip.x + clip.width);
  const y1 = Math.min(bounds.top + bounds.height, clip.y + clip.height);
  if (x1 <= x0 || y1 <= y0) return null;
  return {
    left: x0 - clip.x,
    top: y0 - clip.y,
    width: x1 - x0,
    height: y1 - y0,
  };
}

async function applyClipBox(
  imgBuf: Buffer,
  items: Array<{
    id: string;
    uuid: string;
    name: string;
    type: string;
    bounds: Bounds;
  }>,
  clip: ClipBox,
  scale: number,
  fullWidth: number,
  fullHeight: number,
): Promise<{ imgBuf: Buffer; width: number; height: number; items: typeof items }> {
  const left = Math.max(0, Math.round(clip.x * scale));
  const top = Math.max(0, Math.round(clip.y * scale));
  const cropW = Math.min(Math.round(clip.width * scale), fullWidth - left);
  const cropH = Math.min(Math.round(clip.height * scale), fullHeight - top);

  if (cropW <= 0 || cropH <= 0) {
    throw new Error('clip_box is outside the exported artboard bounds');
  }

  const cropped = await sharp(imgBuf)
    .extract({ left, top, width: cropW, height: cropH })
    .png()
    .toBuffer();

  const clippedItems: typeof items = [];
  for (const item of items) {
    const rebased = clipBounds(item.bounds, clip);
    if (rebased) clippedItems.push({ ...item, bounds: rebased });
  }

  return { imgBuf: Buffer.from(cropped), width: cropW, height: cropH, items: clippedItems };
}

const RULER_BAND_PX = 22;
const RULER_TICK_MAJOR = 8;
const RULER_TICK_MINOR = 4;

function niceRulerStep(spanPt: number): number {
  if (spanPt <= 0) return 10;
  const rough = spanPt / 10;
  const mag = 10 ** Math.floor(Math.log10(rough));
  if (!Number.isFinite(mag) || mag === 0) return 10;
  const norm = rough / mag;
  const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10;
  return Math.max(1, nice * mag);
}

function isMajorRulerTick(value: number, step: number): boolean {
  const n = Math.round(value / step);
  return Math.abs(value - n * step) < step * 0.02;
}

/** Screen-space rulers in artboard points (Y-down), scaled to export pixels. */
function appendCoordinateRulers(parts: string[], width: number, height: number, scale: number): void {
  const band = RULER_BAND_PX;
  const wPt = width / scale;
  const hPt = height / scale;
  const stepX = niceRulerStep(wPt);
  const stepY = niceRulerStep(hPt);
  const minorX = stepX / 5;
  const minorY = stepY / 5;

  parts.push(
    `<rect x="0" y="0" width="${width}" height="${band}" fill="rgba(20,20,24,0.72)"/>`,
    `<rect x="0" y="0" width="${band}" height="${height}" fill="rgba(20,20,24,0.72)"/>`,
  );

  for (let x = 0; x <= wPt + minorX * 0.5; x += minorX) {
    const px = Math.round(x * scale);
    const major = isMajorRulerTick(x, stepX);
    const len = major ? RULER_TICK_MAJOR : RULER_TICK_MINOR;
    parts.push(
      `<line x1="${px}" y1="${band}" x2="${px}" y2="${band - len}" stroke="#c8c8d0" stroke-width="1"/>`,
    );
  }
  for (let x = 0; x <= wPt + stepX * 0.5; x += stepX) {
    const px = Math.round(x * scale);
    parts.push(
      `<text x="${px + 3}" y="13" font-size="10" font-family="Arial,sans-serif" fill="#f0f0f5">${Math.round(x)}</text>`,
    );
  }

  for (let y = 0; y <= hPt + minorY * 0.5; y += minorY) {
    const py = Math.round(y * scale);
    const major = isMajorRulerTick(y, stepY);
    const len = major ? RULER_TICK_MAJOR : RULER_TICK_MINOR;
    parts.push(
      `<line x1="${band}" y1="${py}" x2="${band - len}" y2="${py}" stroke="#c8c8d0" stroke-width="1"/>`,
    );
  }
  for (let y = 0; y <= hPt + stepY * 0.5; y += stepY) {
    const py = Math.round(y * scale);
    parts.push(
      `<text x="3" y="${py + 12}" font-size="10" font-family="Arial,sans-serif" fill="#f0f0f5">${Math.round(y)}</text>`,
    );
  }

  parts.push(
    `<text x="3" y="13" font-size="9" font-family="Arial,sans-serif" fill="#ff6688">0,0</text>`,
  );
}

export async function capture_preview(options?: {
  artboard_index?: number;
  scale?: number;
  max_labels?: number;
  clip_box?: ClipBox;
  show_rulers?: boolean;
  skip_guard?: boolean;
}): Promise<PreviewResult> {
  const guard = await runOcclusionGuard({ skip: options?.skip_guard });
  const diagnostics = guardDiagnostics(guard);
  const warnings = [...guard.warnings];

  if (!guard.result.ok) {
    const err = new Error(formatAbortMessage(guard.result));
    Object.assign(err, { diagnostics, warnings, guardStatus: guard.guardStatus });
    throw err;
  }

  const dir = await mkdtemp(join(tmpdir(), 'illustrator-mcp-preview-'));
  const scale = options?.scale ?? 1;

  try {
    const outPath = join(dir, 'preview.png');
    const payload = (await executeJsxHeavy(EXPORT_JSX, {
      output_path: outPath,
      artboard_index: options?.artboard_index,
      scale,
    })) as {
      output_path: string;
      width: number;
      height: number;
      items: Array<{
        id: string;
        uuid: string;
        name: string;
        type: string;
        bounds: Bounds;
      }>;
    };

    if (!payload?.output_path) {
      throw new Error('Preview export failed');
    }

    let imgBuf = Buffer.from(await readFile(payload.output_path));
    let width = payload.width;
    let height = payload.height;
    let exportItems = payload.items;

    if (options?.clip_box) {
      const clip = options.clip_box;
      if (clip.width <= 0 || clip.height <= 0) {
        throw new Error('clip_box width and height must be positive');
      }
      const clipped = await applyClipBox(imgBuf, exportItems, clip, scale, width, height);
      imgBuf = Buffer.from(clipped.imgBuf);
      width = clipped.width;
      height = clipped.height;
      exportItems = clipped.items;
    }

    const maxLabels = options?.max_labels ?? 40;
    const items = exportItems.slice(0, maxLabels);

    const annotations: AnnotationItem[] = items.map((item, idx) => ({
      index: idx + 1,
      id: item.id,
      uuid: item.uuid,
      name: item.name,
      type: item.type,
      bounds: item.bounds,
    }));

    const svgParts = [
      `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">`,
    ];
    if (options?.show_rulers) {
      appendCoordinateRulers(svgParts, width, height, scale);
    }
    for (const ann of annotations) {
      const b = scaleBounds(ann.bounds, scale);
      const x = Math.round(b.left);
      const y = Math.round(b.top);
      const w = Math.max(2, Math.round(b.width));
      const h = Math.max(2, Math.round(b.height));
      svgParts.push(
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#FF3366" stroke-width="2"/>`,
        `<text x="${x + 4}" y="${y + 16}" font-size="14" font-family="Arial" fill="#FF3366" font-weight="bold">${ann.index}</text>`,
      );
    }
    svgParts.push('</svg>');
    const overlay = Buffer.from(svgParts.join('\n'));

    const annotated = await sharp(imgBuf)
      .composite([{ input: overlay, top: 0, left: 0 }])
      .png()
      .toBuffer();

    return {
      imageBase64: annotated.toString('base64'),
      mimeType: 'image/png',
      annotationMap: annotations,
      domMap: buildDomMap(annotations),
      width,
      height,
      outputPath: payload.output_path,
      clipBox: options?.clip_box,
      diagnostics,
      warnings,
    };
  } finally {
    await rm(dir, { recursive: true, force: true }).catch(() => {});
  }
}

/** @deprecated Use capture_preview */
export const captureAnnotatedPreview = capture_preview;
