import sharp from 'sharp';

export type DominantColor = {
  r: number;
  g: number;
  b: number;
  hex: string;
  percentage: number;
};

/**
 * Extract dominant colors from an image (Pillow-style quantization via sharp).
 */
export async function extractDominantColors(
  filePath: string,
  options?: {
    maxColors?: number;
    maxDimension?: number;
    dedupDistance?: number;
  },
): Promise<DominantColor[]> {
  const maxColors = options?.maxColors ?? 8;
  const maxDimension = options?.maxDimension ?? 512;
  const dedupDistance = options?.dedupDistance ?? 30;

  try {
    let pipeline = sharp(filePath).ensureAlpha().removeAlpha().toColourspace('srgb');
    const meta = await pipeline.metadata();
    const w = meta.width ?? 0;
    const h = meta.height ?? 0;
    if (w === 0 || h === 0) return [];

    if (Math.max(w, h) > maxDimension) {
      const scale = maxDimension / Math.max(w, h);
      pipeline = pipeline.resize(
        Math.max(1, Math.round(w * scale)),
        Math.max(1, Math.round(h * scale)),
        { fit: 'inside' },
      );
    }

    const { data, info } = await pipeline
      .raw()
      .toBuffer({ resolveWithObject: true });

    const totalPixels = info.width * info.height;
    if (totalPixels === 0) return [];

    // Median-cut style bucketing: quantize each channel to reduce unique colors
    const levels = Math.max(2, Math.min(16, Math.ceil(Math.cbrt(maxColors * 4))));
    const counts = new Map<string, { r: number; g: number; b: number; count: number }>();

    for (let i = 0; i < data.length; i += info.channels) {
      const r = data[i]!;
      const g = data[i + 1]!;
      const b = data[i + 2]!;
      const qr = Math.min(levels - 1, Math.floor((r / 256) * levels));
      const qg = Math.min(levels - 1, Math.floor((g / 256) * levels));
      const qb = Math.min(levels - 1, Math.floor((b / 256) * levels));
      const key = `${qr},${qg},${qb}`;
      const bucket = counts.get(key);
      if (bucket) {
        bucket.r += r;
        bucket.g += g;
        bucket.b += b;
        bucket.count += 1;
      } else {
        counts.set(key, { r, g, b, count: 1 });
      }
    }

    const rawColors: Array<{ r: number; g: number; b: number; percentage: number }> = [];
    for (const bucket of counts.values()) {
      const r = Math.round(bucket.r / bucket.count);
      const g = Math.round(bucket.g / bucket.count);
      const b = Math.round(bucket.b / bucket.count);
      const pct = Math.round((1000 * bucket.count) / totalPixels) / 10;
      rawColors.push({ r, g, b, percentage: pct });
    }
    rawColors.sort((a, b) => b.percentage - a.percentage);

    const deduped: Array<{ r: number; g: number; b: number; percentage: number }> = [];
    for (const c of rawColors) {
      let merged = false;
      for (const d of deduped) {
        const dist = Math.sqrt(
          (c.r - d.r) ** 2 + (c.g - d.g) ** 2 + (c.b - d.b) ** 2,
        );
        if (dist < dedupDistance) {
          d.percentage = Math.round((d.percentage + c.percentage) * 10) / 10;
          merged = true;
          break;
        }
      }
      if (!merged) {
        deduped.push({ ...c });
      }
    }

    deduped.sort((a, b) => b.percentage - a.percentage);
    return deduped.slice(0, maxColors).map((c) => ({
      r: c.r,
      g: c.g,
      b: c.b,
      hex: `#${c.r.toString(16).padStart(2, '0')}${c.g.toString(16).padStart(2, '0')}${c.b.toString(16).padStart(2, '0')}`.toUpperCase(),
      percentage: c.percentage,
    }));
  } catch {
    return [];
  }
}
