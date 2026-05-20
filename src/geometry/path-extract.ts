import type { SvgPathRing } from './svg-path.js';

export interface ExtractedPathPoint {
  anchor: [number, number];
  left?: [number, number];
  right?: [number, number];
}

export interface ExtractedPath {
  points: ExtractedPathPoint[];
  closed: boolean;
  hasHandles?: boolean;
  style?: {
    filled?: boolean;
    stroked?: boolean;
    fillColor?: { model: string; r?: number; g?: number; b?: number; c?: number; m?: number; y?: number; k?: number };
    strokeColor?: { model: string; r?: number; g?: number; b?: number; c?: number; m?: number; y?: number; k?: number };
    strokeWidth?: number;
    opacity?: number;
  };
  mcpId?: string;
}

function flattenCubic(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number,
  emit: (x: number, y: number) => void,
  steps = 8,
): void {
  for (let s = 1; s <= steps; s++) {
    const t = s / steps;
    const u = 1 - t;
    const x = u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3;
    const y = u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3;
    emit(x, y);
  }
}

function flattenBezierPath(points: ExtractedPathPoint[], closed: boolean, steps = 8): Array<[number, number]> {
  const n = points.length;
  if (n === 0) return [];
  if (n === 1) return [points[0].anchor];

  const out: Array<[number, number]> = [];
  const segCount = closed ? n : n - 1;

  for (let i = 0; i < segCount; i++) {
    const curr = points[i];
    const next = points[(i + 1) % n];
    const x0 = curr.anchor[0];
    const y0 = curr.anchor[1];
    const x1 = (curr.right ?? curr.anchor)[0];
    const y1 = (curr.right ?? curr.anchor)[1];
    const x2 = (next.left ?? next.anchor)[0];
    const y2 = (next.left ?? next.anchor)[1];
    const x3 = next.anchor[0];
    const y3 = next.anchor[1];

    if (i === 0) out.push([x0, y0]);
    flattenCubic(x0, y0, x1, y1, x2, y2, x3, y3, (x, y) => out.push([x, y]), steps);
  }

  return out;
}

export function extractedPathToRing(path: ExtractedPath): SvgPathRing {
  if (!path.hasHandles) {
    return {
      points: path.points.map((p) => [p.anchor[0], p.anchor[1]]),
      closed: path.closed,
    };
  }
  return {
    points: flattenBezierPath(path.points, path.closed),
    closed: path.closed,
  };
}

export function extractedPathsToRings(paths: ExtractedPath[]): SvgPathRing[] {
  return paths.map(extractedPathToRing);
}
