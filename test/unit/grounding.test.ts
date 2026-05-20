import { describe, expect, it } from 'vitest';
import { buildDomMap, type AnnotationItem } from '../../src/vlm/grounding.js';

function ann(
  index: number,
  left: number,
  top: number,
  width: number,
  height: number,
  overrides: Partial<AnnotationItem> = {},
): AnnotationItem {
  return {
    index,
    id: `id-${index}`,
    uuid: `uuid-${index}`,
    name: `Item ${index}`,
    type: 'pathItem',
    bounds: { left, top, width, height },
    ...overrides,
  };
}

describe('buildDomMap', () => {
  it('returns empty summary when no annotations', () => {
    const { nodes, summary } = buildDomMap([]);
    expect(nodes).toEqual([]);
    expect(summary).toMatch(/No annotatable items/);
  });

  it('assigns left/right spatial relations', () => {
    const annotations = [
      ann(1, 0, 0, 20, 20),
      ann(2, 100, 0, 20, 20),
    ];
    const { nodes } = buildDomMap(annotations);
    const left = nodes.find((n) => n.index === 1)!;
    const right = nodes.find((n) => n.index === 2)!;
    expect(left.relations.some((r) => r.startsWith('right of #2'))).toBe(true);
    expect(right.relations.some((r) => r.startsWith('left of #1'))).toBe(true);
  });

  it('assigns above/below when vertically separated', () => {
    const annotations = [
      ann(1, 0, 0, 30, 30),
      ann(2, 0, 80, 30, 30),
    ];
    const { nodes } = buildDomMap(annotations);
    const top = nodes.find((n) => n.index === 1)!;
    const bottom = nodes.find((n) => n.index === 2)!;
    expect(top.relations.some((r) => r.startsWith('below #2'))).toBe(true);
    expect(bottom.relations.some((r) => r.startsWith('above #1'))).toBe(true);
  });

  it('detects overlaps for nearly coincident centers', () => {
    const annotations = [
      ann(1, 0, 0, 40, 40),
      ann(2, 5, 5, 40, 40),
    ];
    const { nodes } = buildDomMap(annotations);
    expect(nodes[0].relations.some((r) => r.startsWith('overlaps #2'))).toBe(true);
    expect(nodes[0].relations.length).toBeLessThanOrEqual(6);
  });

  it('includes labeled item count in summary', () => {
    const { summary } = buildDomMap([ann(1, 0, 0, 10, 10), ann(2, 20, 0, 10, 10)]);
    expect(summary).toMatch(/2 labeled items/);
  });
});
