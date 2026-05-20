/**
 * VLM occlusion guard — programmatic pre-flight before annotated preview.
 * jinkeda-compatible Q001 / Q003 / Q004 checks plus host readiness warnings.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { executeJsx } from '../executor/jsx-runner.js';
import { ErrorCodes, type ErrorCode } from '../errors/codes.js';

// ── Thresholds (docs/qa_invariants.md) ─────────────────────────────────────
export const COVER_THRESHOLD = 0.9;
export const OPACITY_THRESHOLD = 95;
export const MAX_VISIBLE_LAYERS_TO_SCAN = 2;
export const DEFAULT_BG_LAYER_NAMES = new Set(['sky', 'background', 'bg']);

/** Warn when selection or document size may degrade preview / host responsiveness. */
export const SELECTION_COMPLEXITY_WARN = 200;
export const TOTAL_ITEMS_COMPLEXITY_WARN = 3000;

const FILLABLE_TYPES = new Set(['PathItem', 'CompoundPathItem']);
const RASTER_TYPES = new Set(['RasterItem', 'PlacedItem']);
const CHECKABLE_TYPES = new Set([...FILLABLE_TYPES, ...RASTER_TYPES]);

// ── Types ────────────────────────────────────────────────────────────────────

export interface LayerMeta {
  name: string;
  index: number;
  visible: boolean;
  locked: boolean;
  itemCount: number;
}

export interface TopLayerItem {
  name: string;
  typename: string;
  layerName: string;
  layerIndex: number;
  opacity: number;
  filled: boolean;
  stroked: boolean;
  blendingMode: string;
  clipped: boolean;
  fillColorHex: string | null;
  bounds: [number, number, number, number];
  coverRatio: number;
  mcpId: string | null;
}

export interface ZTelemetry {
  layers: LayerMeta[];
  topLayerItems: TopLayerItem[];
  artboardRect: [number, number, number, number];
  totalItemCount: number;
  selectionCount?: number;
  modalRisk?: boolean;
  modalReason?: string;
}

export interface OcclusionFinding {
  code: ErrorCode;
  severity: 'abort' | 'warn';
  offender: Record<string, unknown>;
  message: string;
}

export interface OcclusionResult {
  ok: boolean;
  findings: OcclusionFinding[];
  diagnostics: Record<string, unknown>;
  suggestedFix: Record<string, unknown>[];
}

export interface GuardRunResult {
  result: OcclusionResult;
  telemetry: ZTelemetry;
  warnings: string[];
  guardStatus: 'passed' | 'aborted' | 'skipped';
}

// ── Geometry ─────────────────────────────────────────────────────────────────

export function intersectionArea(bounds: number[], artboard: number[]): number {
  const [iLeft, iTop, iRight, iBottom] = bounds;
  const [aLeft, aTop, aRight, aBottom] = artboard;
  const xOverlap = Math.max(0, Math.min(iRight, aRight) - Math.max(iLeft, aLeft));
  const yOverlap = Math.max(0, Math.min(iTop, aTop) - Math.max(iBottom, aBottom));
  return xOverlap * yOverlap;
}

export function artboardArea(artboard: number[]): number {
  const [aLeft, aTop, aRight, aBottom] = artboard;
  return Math.abs(aRight - aLeft) * Math.abs(aTop - aBottom);
}

// ── Host readiness (selection complexity + modal risk) ───────────────────────

export function checkSelectionComplexity(
  selectionCount: number,
  totalItemCount: number,
): string[] {
  const warnings: string[] = [];
  if (selectionCount >= SELECTION_COMPLEXITY_WARN) {
    warnings.push(
      `Large selection (${selectionCount} items) may slow preview export; consider deselecting or isolating the artboard view.`,
    );
  }
  if (totalItemCount >= TOTAL_ITEMS_COMPLEXITY_WARN) {
    warnings.push(
      `High document complexity (${totalItemCount} top-level page items) may reduce preview fidelity.`,
    );
  }
  return warnings;
}

export function checkModalRisk(modalRisk: boolean, modalReason?: string): string | null {
  if (!modalRisk) return null;
  const detail = modalReason ? `: ${modalReason}` : '';
  return (
    `Modal or blocking UI may be open in Illustrator${detail}. ` +
    'Close dialogs and keep Illustrator in the foreground before VLM preview (C002).'
  );
}

// ── Occlusion checks (Q001 / Q003 / Q004) ────────────────────────────────────

export function checkOcclusion(
  layers: LayerMeta[],
  topLayerItems: TopLayerItem[],
  artboardRect: number[],
  totalItemCount: number,
  bgLayerNames: Set<string> = DEFAULT_BG_LAYER_NAMES,
): OcclusionResult {
  const effectiveNames = new Set(
    [...bgLayerNames].map((n) => n.trim().toLowerCase()),
  );
  const findings: OcclusionFinding[] = [];
  const diag: Record<string, unknown> = {
    layers_checked: 0,
    items_scanned: 0,
    total_items: totalItemCount,
  };

  if (totalItemCount <= 1) {
    diag.bypass = 'single_item';
    return { ok: true, findings, diagnostics: diag, suggestedFix: [] };
  }

  const abArea = artboardArea(artboardRect);
  if (abArea <= 0) {
    diag.bypass = 'zero_artboard_area';
    return { ok: true, findings, diagnostics: diag, suggestedFix: [] };
  }
  diag.artboard_area = abArea;

  let visibleLayers = 0;
  for (const layer of layers) {
    if (!layer.visible || layer.locked) continue;
    visibleLayers += 1;
    diag.layers_checked = visibleLayers;

    if (visibleLayers === 1) {
      const nameLower = (layer.name ?? '').toLowerCase().trim();
      if (effectiveNames.has(nameLower)) {
        findings.push({
          code: ErrorCodes.Q003,
          severity: 'abort',
          offender: {
            name: layer.name,
            layerIndex: layer.index ?? 0,
            type: 'layer',
          },
          message:
            `Background layer '${layer.name}' is topmost visible (index ${layer.index ?? 0}). ` +
            'Background layers should be at the bottom of the stack.',
        });
      }
    }

    if (visibleLayers >= MAX_VISIBLE_LAYERS_TO_SCAN) break;
  }

  for (const item of topLayerItems) {
    diag.items_scanned = (diag.items_scanned as number) + 1;
    const typename = item.typename ?? '';

    if (typename === 'GroupItem') {
      if (!item.clipped) continue;
    } else if (!CHECKABLE_TYPES.has(typename)) {
      continue;
    }

    let isFilled = item.filled ?? false;
    if (RASTER_TYPES.has(typename)) {
      isFilled = true;
    } else if (typename === 'GroupItem' && item.clipped) {
      isFilled = true;
    }

    if (!isFilled) continue;

    const opacity = item.opacity ?? 100;
    if (opacity < OPACITY_THRESHOLD) continue;

    const bounds = item.bounds;
    if (!bounds || bounds.length < 4) continue;

    let coverRatio = item.coverRatio;
    if (coverRatio == null) {
      const inter = intersectionArea(bounds, artboardRect);
      coverRatio = abArea > 0 ? inter / abArea : 0;
    }

    if (coverRatio < COVER_THRESHOLD) continue;

    const blend = item.blendingMode ?? 'Normal';
    const offenderInfo: Record<string, unknown> = {
      name: item.name ?? '<unnamed>',
      typename,
      layer: item.layerName ?? '',
      layerIndex: item.layerIndex ?? -1,
      opacity,
      blendingMode: blend,
      coverRatio: Math.round(coverRatio * 1000) / 1000,
      bounds,
      mcpId: item.mcpId,
    };

    if (blend === 'Normal') {
      findings.push({
        code: ErrorCodes.Q001,
        severity: 'abort',
        offender: offenderInfo,
        message:
          `'${offenderInfo.name}' (${typename}) covers ${Math.round(coverRatio * 100)}% of artboard ` +
          `with Normal blend, opacity=${opacity}%. Likely occluding all content below.`,
      });
    } else {
      findings.push({
        code: ErrorCodes.Q004,
        severity: 'warn',
        offender: offenderInfo,
        message:
          `'${offenderInfo.name}' (${typename}) covers ${Math.round(coverRatio * 100)}% of artboard ` +
          `with ${blend} blend, opacity=${opacity}%. Intentional overlay?`,
      });
    }
  }

  const hasAbort = findings.some((f) => f.severity === 'abort');
  const suggestedFix = hasAbort ? buildSuggestedFix(findings) : [];

  return {
    ok: !hasAbort,
    findings,
    diagnostics: diag,
    suggestedFix,
  };
}

function buildSuggestedFix(findings: OcclusionFinding[]): Record<string, unknown>[] {
  const ops: Record<string, unknown>[] = [];

  for (const f of findings) {
    if (f.severity !== 'abort') continue;

    if (f.code === ErrorCodes.Q003) {
      ops.push({
        task: 'layer_create',
        params: {
          name: f.offender.name ?? 'Sky',
          placement: 'bottom',
        },
        _note:
          "layer_create with existing name will find the layer; placement='bottom' moves it.",
      });
    } else if (f.code === ErrorCodes.Q001) {
      const mcpId = f.offender.mcpId;
      if (typeof mcpId === 'string' && mcpId) {
        ops.push({
          task: 'zorder_back',
          targets: { type: 'id', ids: [mcpId] },
          params: {},
          _note: 'Sends item to back of its layer.',
        });
      }
    }
  }

  return ops;
}

export function formatAbortMessage(result: OcclusionResult): string {
  const lines = ['[PREVIEW ABORTED BY SYSTEM GUARD]', ''];

  for (const f of result.findings) {
    if (f.severity === 'abort') {
      lines.push(`CRITICAL ERROR ${f.code}: ${f.message}`);
    }
  }
  for (const f of result.findings) {
    if (f.severity === 'warn') {
      lines.push(`WARNING ${f.code}: ${f.message}`);
    }
  }

  lines.push(
    '',
    'The preview image was NOT generated because the top-most item occludes the canvas.',
    'If rendered, you would see a solid color.',
    '',
    'ACTION REQUIRED: Execute suggested_fix ops in diagnostics, correct Z-order, then retry.',
  );

  return lines.join('\n');
}

// ── Telemetry runner ─────────────────────────────────────────────────────────

const __dir = dirname(fileURLToPath(import.meta.url));
const Z_TELEMETRY_BODY = readFileSync(
  join(__dir, '../jsx/libraries/z_telemetry.jsx'),
  'utf8',
).replace(
  /\/\/ ── Return[\s\S]*$/,
  `// ── Host readiness + result ─────────────────────────────────
var selectionCount = 0;
var modalRisk = false;
var modalReason = "";
try {
  selectionCount = doc.selection.length;
} catch (selErr) {
  modalRisk = true;
  modalReason = selErr.message || String(selErr);
}
if (!modalRisk) {
  try {
    var _layerProbe = doc.layers.length;
  } catch (layerErr) {
    modalRisk = true;
    modalReason = layerErr.message || String(layerErr);
  }
}
writeResultFile(RESULT_PATH, {
  ok: true,
  data: {
    layers: layersData,
    topLayerItems: topItems,
    artboardRect: [abr[0], abr[1], abr[2], abr[3]],
    totalItemCount: totalCount,
    selectionCount: selectionCount,
    modalRisk: modalRisk,
    modalReason: modalReason
  }
});`,
);

const TELEMETRY_JSX = `
function __mcp_check() {}
var preflight = preflightChecks();
if (preflight) {
  writeResultFile(RESULT_PATH, preflight);
} else {
  try {
    ${Z_TELEMETRY_BODY}
  } catch (e) {
    writeResultFile(RESULT_PATH, { error: true, message: e.message || String(e) });
  }
}
`;

export async function runOcclusionGuard(options?: {
  bgLayerNames?: Set<string>;
  skip?: boolean;
}): Promise<GuardRunResult> {
  if (options?.skip) {
    return {
      result: { ok: true, findings: [], diagnostics: { bypass: 'skipped' }, suggestedFix: [] },
      telemetry: {
        layers: [],
        topLayerItems: [],
        artboardRect: [0, 0, 0, 0],
        totalItemCount: 0,
      },
      warnings: [],
      guardStatus: 'skipped',
    };
  }

  let raw: Record<string, unknown>;
  try {
    raw = (await executeJsx(TELEMETRY_JSX, {}, { timeout: 15_000 })) as Record<string, unknown>;
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return {
      result: {
        ok: true,
        findings: [],
        diagnostics: { bypass: 'exec_error', error: message },
        suggestedFix: [],
      },
      telemetry: {
        layers: [],
        topLayerItems: [],
        artboardRect: [0, 0, 0, 0],
        totalItemCount: 0,
      },
      warnings: [`Occlusion telemetry unavailable: ${message}`],
      guardStatus: 'skipped',
    };
  }

  const telemetry = normalizeTelemetry(raw);
  const warnings: string[] = [];

  warnings.push(
    ...checkSelectionComplexity(
      telemetry.selectionCount ?? 0,
      telemetry.totalItemCount,
    ),
  );
  const modalWarn = checkModalRisk(telemetry.modalRisk === true, telemetry.modalReason);
  if (modalWarn) warnings.push(modalWarn);

  const result = checkOcclusion(
    telemetry.layers,
    telemetry.topLayerItems,
    telemetry.artboardRect,
    telemetry.totalItemCount,
    options?.bgLayerNames,
  );

  for (const f of result.findings) {
    if (f.severity === 'warn') {
      warnings.push(`${f.code}: ${f.message}`);
    }
  }

  const guardStatus = result.ok ? 'passed' : 'aborted';

  return { result, telemetry, warnings, guardStatus };
}

function normalizeTelemetry(raw: Record<string, unknown>): ZTelemetry {
  const data =
    raw && typeof raw === 'object' && 'layers' in raw
      ? raw
      : (raw.data as Record<string, unknown> | undefined) ?? raw;

  return {
    layers: (data.layers as LayerMeta[]) ?? [],
    topLayerItems: (data.topLayerItems as TopLayerItem[]) ?? [],
    artboardRect: (data.artboardRect as [number, number, number, number]) ?? [0, 0, 0, 0],
    totalItemCount: (data.totalItemCount as number) ?? 0,
    selectionCount: data.selectionCount as number | undefined,
    modalRisk: data.modalRisk as boolean | undefined,
    modalReason: data.modalReason as string | undefined,
  };
}

export function guardDiagnostics(
  guard: GuardRunResult,
): Record<string, unknown> {
  return {
    guard_status: guard.guardStatus,
    occlusion_guard: guard.result.diagnostics,
    occlusion_findings: guard.result.findings.map((f) => ({
      code: f.code,
      severity: f.severity,
      message: f.message,
      offender: f.offender,
    })),
    suggested_fix: guard.result.suggestedFix,
    selection_count: guard.telemetry.selectionCount ?? 0,
    modal_risk: guard.telemetry.modalRisk === true,
    total_item_count: guard.telemetry.totalItemCount,
  };
}
