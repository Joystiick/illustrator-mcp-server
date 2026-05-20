import { describe, expect, it } from 'vitest';
import { buildAssertLayoutOps } from '../../src/tools/agent/assert-layout.js';

describe('buildAssertLayoutOps', () => {
  it('builds shorthand assert_count with default targets', () => {
    const ops = buildAssertLayoutOps({
      assert_count: { expected: 3 },
      targets: { type: 'selection' },
    });
    expect(ops).toEqual([
      {
        task: 'assert_count',
        params: { expected: 3 },
        targets: { type: 'selection' },
      },
    ]);
  });

  it('builds assert_exists without targets', () => {
    const ops = buildAssertLayoutOps({
      assert_exists: { ids: ['a', 'b'] },
    });
    expect(ops).toEqual([{ task: 'assert_exists', params: { ids: ['a', 'b'] } }]);
  });

  it('combines shorthand and checks array', () => {
    const ops = buildAssertLayoutOps({
      assert_bounds: {},
      checks: [{ type: 'count', expected: 1, layer: 'Art' }],
    });
    expect(ops).toHaveLength(2);
    expect(ops[0].task).toBe('assert_bounds');
    expect(ops[1]).toMatchObject({
      task: 'assert_count',
      params: { expected: 1, layer: 'Art' },
    });
  });
});
