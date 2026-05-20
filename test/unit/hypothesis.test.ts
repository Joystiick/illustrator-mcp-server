import { describe, expect, it } from 'vitest';
import { matchHypothesisLayout, type AnnotationItem } from '../../src/vlm/hypothesis.js';

function ann(
  index: number,
  id: string,
  left: number,
  top: number,
  width: number,
  height: number,
): AnnotationItem {
  return {
    index,
    id,
    uuid: `uuid-${id}`,
    name: id,
    type: 'pathItem',
    bounds: { left, top, width, height },
  };
}

describe('matchHypothesisLayout', () => {
  const row = [ann(1, 'a', 0, 10, 40, 20), ann(2, 'b', 60, 12, 40, 20)];

  it('reports missing target ids', () => {
    const result = matchHypothesisLayout('a left of b', row, ['a', 'missing']);
    expect(result.matches).toBe(false);
    expect(result.targets_missing).toContain('missing');
  });

  it('detects horizontal row layout', () => {
    const result = matchHypothesisLayout('items in a horizontal row', row, ['a', 'b']);
    expect(result.matches).toBe(true);
    expect(result.confidence).toBeGreaterThan(0.5);
  });

  it('checks left-of relation using DOM', () => {
    const result = matchHypothesisLayout('a is left of b', row, ['a', 'b']);
    expect(result.matches).toBe(true);
    expect(result.evidence.some((e) => e.includes('right of') || e.includes('matches hypothesis'))).toBe(
      true,
    );
  });

  it('rejects column claim on a row', () => {
    const result = matchHypothesisLayout('stacked in a column', row, ['a', 'b']);
    expect(result.matches).toBe(false);
  });
});
