import { describe, expect, it } from 'vitest';
import { parseSvgPathD } from '../../src/geometry/svg-path.js';

describe('parseSvgPathD', () => {
  it('parses M L Z as a closed square ring', () => {
    const rings = parseSvgPathD('M 0 0 L 10 0 L 10 10 L 0 10 Z');
    expect(rings).toHaveLength(1);
    expect(rings[0].closed).toBe(true);
    const xs = rings[0].points.map((p) => p[0]);
    const ys = rings[0].points.map((p) => p[1]);
    expect(xs).toContain(0);
    expect(xs).toContain(10);
    expect(ys).toContain(0);
    expect(ys).toContain(10);
  });

  it('parses relative l after M', () => {
    const rings = parseSvgPathD('M 0 0 l 5 0 l 0 5 l -5 0 Z');
    expect(rings).toHaveLength(1);
    expect(rings[0].points.some(([x, y]) => x === 5 && y === 5)).toBe(true);
  });

  it('flattens cubic C segments into multiple points', () => {
    const rings = parseSvgPathD('M 0 0 C 0 10 10 10 10 0 Z');
    expect(rings).toHaveLength(1);
    expect(rings[0].points.length).toBeGreaterThan(4);
    const last = rings[0].points[rings[0].points.length - 1];
    expect(last[0]).toBeCloseTo(0, 5);
    expect(last[1]).toBeCloseTo(0, 5);
  });

  it('rejects unsupported commands', () => {
    expect(() => parseSvgPathD('M 0 0 Q 5 5 10 0')).toThrow(/Unsupported SVG path command/);
  });
});
