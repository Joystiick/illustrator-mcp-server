import { describe, expect, it } from 'vitest';
import { booleanPaths, booleanToRegions } from '../../src/geometry/boolean.js';
import type { SvgPathRing } from '../../src/geometry/svg-path.js';

function squareRing(x: number, y: number, size: number): SvgPathRing {
  return {
    closed: true,
    points: [
      [x, y],
      [x + size, y],
      [x + size, y + size],
      [x, y + size],
    ],
  };
}

describe('booleanPaths', () => {
  it('unites overlapping squares into at least one ring', () => {
    const subject = [squareRing(0, 0, 10)];
    const clip = [squareRing(5, 5, 10)];
    const result = booleanPaths(subject, clip, 'unite');
    expect(result.length).toBeGreaterThan(0);
    for (const ring of result) {
      expect(ring.closed).toBe(true);
      expect(ring.points.length).toBeGreaterThanOrEqual(3);
    }
  });

  it('subtract returns closed rings distinct from the subject', () => {
    const subject = [squareRing(0, 0, 20)];
    const clip = [squareRing(10, 10, 5)];
    const subtracted = booleanPaths(subject, clip, 'subtract');
    expect(subtracted.length).toBeGreaterThan(0);
    expect(subtracted.every((r) => r.closed && r.points.length >= 3)).toBe(true);
    expect(JSON.stringify(subtracted)).not.toEqual(JSON.stringify(subject));
  });

  it('intersect returns only the overlapping region', () => {
    const subject = [squareRing(0, 0, 20)];
    const clip = [squareRing(15, 15, 10)];
    const intersected = booleanPaths(subject, clip, 'intersect');
    expect(intersected.length).toBeGreaterThan(0);
    const xs = intersected.flatMap((r) => r.points.map((p) => p[0]));
    const ys = intersected.flatMap((r) => r.points.map((p) => p[1]));
    expect(Math.min(...xs)).toBeGreaterThanOrEqual(15);
    expect(Math.max(...xs)).toBeLessThanOrEqual(20);
    expect(Math.min(...ys)).toBeGreaterThanOrEqual(15);
    expect(Math.max(...ys)).toBeLessThanOrEqual(20);
  });
});
