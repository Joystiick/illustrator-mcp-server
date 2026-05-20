import { describe, expect, it } from 'vitest';
import {
  STYLE_OP_TASKS,
  buildApplyStyleBatchOps,
} from '../../src/tools/agent/apply-style-batch.js';

describe('buildApplyStyleBatchOps', () => {
  it('maps shorthand fields to SOC style_set_* tasks', () => {
    const ops = buildApplyStyleBatchOps({
      uuids: ['u1'],
      fill: { r: 1, g: 2, b: 3 },
      stroke: { width: 2 },
      opacity: 50,
    });
    expect(ops).toEqual([
      { task: STYLE_OP_TASKS.style_fill, params: { r: 1, g: 2, b: 3 } },
      { task: STYLE_OP_TASKS.style_stroke, params: { width: 2 } },
      { task: STYLE_OP_TASKS.opacity, params: { opacity: 50 } },
    ]);
  });

  it('maps explicit op aliases', () => {
    const ops = buildApplyStyleBatchOps({
      uuids: ['u1'],
      ops: [{ op: 'opacity', params: { opacity: 100 } }],
    });
    expect(ops).toEqual([{ task: 'style_set_opacity', params: { opacity: 100 } }]);
  });
});
