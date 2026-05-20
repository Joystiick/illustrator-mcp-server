import sharp from 'sharp';

export interface ProbePoint {
  x: number;
  y: number;
  label?: string;
}

const PROBE_RADIUS = 6;
const PROBE_CROSSHAIR = 10;
const PROBE_FONT_SIZE = 12;
const CHAR_WIDTH_APPROX = 7;

/** Screen-space palette (distinct from annotation #FF3366). */
const PROBE_PALETTE = [
  '#FF3C3C',
  '#3CB4FF',
  '#3CDC3C',
  '#FFC828',
  '#C850FF',
  '#FF8C28',
];

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Build SVG overlay for probe markers.
 * Coordinates are artboard screen-space: origin top-left, X right, Y down (points).
 */
export function buildProbeOverlaySvg(
  probePoints: ProbePoint[],
  imageWidth: number,
  imageHeight: number,
  artboardWidthPt: number,
  artboardHeightPt: number,
): string {
  if (
    probePoints.length === 0 ||
    imageWidth <= 0 ||
    imageHeight <= 0 ||
    artboardWidthPt <= 0 ||
    artboardHeightPt <= 0
  ) {
    return `<svg width="${imageWidth}" height="${imageHeight}" xmlns="http://www.w3.org/2000/svg"></svg>`;
  }

  const scaleX = imageWidth / artboardWidthPt;
  const scaleY = imageHeight / artboardHeightPt;
  const parts = [
    `<svg width="${imageWidth}" height="${imageHeight}" xmlns="http://www.w3.org/2000/svg">`,
  ];

  for (let i = 0; i < probePoints.length; i++) {
    const pt = probePoints[i]!;
    const color = PROBE_PALETTE[i % PROBE_PALETTE.length]!;
    const cx = Math.round(pt.x * scaleX);
    const cy = Math.round(pt.y * scaleY);
    const cross = PROBE_CROSSHAIR;

    parts.push(
      `<line x1="${cx - cross}" y1="${cy}" x2="${cx + cross}" y2="${cy}" stroke="${color}" stroke-width="2" opacity="0.86"/>`,
      `<line x1="${cx}" y1="${cy - cross}" x2="${cx}" y2="${cy + cross}" stroke="${color}" stroke-width="2" opacity="0.86"/>`,
      `<circle cx="${cx}" cy="${cy}" r="${PROBE_RADIUS}" fill="${color}" fill-opacity="0.86" stroke="#FFFFFF" stroke-width="1"/>`,
    );

    const coordText = `(${Math.round(pt.x)}, ${Math.round(pt.y)})`;
    const display = pt.label ? `${pt.label} ${coordText}` : coordText;
    const textW = display.length * CHAR_WIDTH_APPROX;
    const textH = PROBE_FONT_SIZE + 4;
    let lx = cx + PROBE_RADIUS + 4;
    let ly = cy - Math.floor(textH / 2);
    if (lx + textW + 8 > imageWidth) {
      lx = cx - PROBE_RADIUS - textW - 8;
    }
    if (ly < 2) ly = 2;
    if (ly + textH > imageHeight - 2) ly = imageHeight - textH - 2;

    const pad = 3;
    parts.push(
      `<rect x="${lx - pad}" y="${ly - pad}" width="${textW + pad * 2}" height="${textH}" rx="4" fill="#000000" fill-opacity="0.63"/>`,
      `<text x="${lx}" y="${ly + PROBE_FONT_SIZE - 2}" font-size="${PROBE_FONT_SIZE}" font-family="Arial,sans-serif" fill="#FFFFFF">${escapeXml(display)}</text>`,
    );
  }

  parts.push('</svg>');
  return parts.join('\n');
}

/** Composite probe crosshairs onto a PNG buffer. */
export async function applyProbeOverlay(
  imgBuf: Buffer,
  probePoints: ProbePoint[],
  artboardWidthPt: number,
  artboardHeightPt: number,
): Promise<Buffer> {
  if (probePoints.length === 0) {
    return imgBuf;
  }

  const meta = await sharp(imgBuf).metadata();
  const imageWidth = meta.width ?? 0;
  const imageHeight = meta.height ?? 0;
  if (imageWidth <= 0 || imageHeight <= 0) {
    return imgBuf;
  }

  const svg = buildProbeOverlaySvg(
    probePoints,
    imageWidth,
    imageHeight,
    artboardWidthPt,
    artboardHeightPt,
  );
  const overlay = Buffer.from(svg);

  return sharp(imgBuf)
    .composite([{ input: overlay, top: 0, left: 0 }])
    .png()
    .toBuffer();
}
