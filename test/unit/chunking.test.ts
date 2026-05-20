import { describe, expect, it } from 'vitest';
import {
  chunkOps,
  DEFAULT_MAX_OPS_PER_CHUNK,
  mergeChunkResults,
  shouldChunk,
} from '../../src/agent/chunking.js';

describe('chunking', () => {
  it('shouldChunk when ops exceed default limit', () => {
    const ops = Array.from({ length: DEFAULT_MAX_OPS_PER_CHUNK + 1 }, (_, i) => ({
      task: 'noop',
      params: { i },
    }));
    expect(shouldChunk(ops)).toBe(true);
  });

  it('chunkOps splits into size-25 segments', () => {
    const ops = Array.from({ length: 60 }, (_, i) => ({ task: `op_${i}` }));
    const chunks = chunkOps(ops);
    expect(chunks).toHaveLength(3);
    expect(chunks[0]).toHaveLength(25);
    expect(chunks[1]).toHaveLength(25);
    expect(chunks[2]).toHaveLength(10);
  });

  it('mergeChunkResults aggregates stats and ok', () => {
    const chunks = [
      { ok: true, stats: { total: 5, executed: 5, passed: 5, failed: 0 } },
      { ok: false, stats: { total: 3, executed: 3, passed: 1, failed: 2 }, errors: [{ task: 'x' }] },
    ];
    const merged = mergeChunkResults(chunks, ['a', 'b']);
    expect(merged.ok).toBe(false);
    expect(merged.stats?.total).toBe(8);
    expect(merged.stats?.failed).toBe(2);
    expect(merged.createdIds).toEqual(['a', 'b']);
    expect(merged.chunks).toBe(2);
    expect((merged.errors as { chunk: number }[])[0].chunk).toBe(1);
  });

  it('mergeChunkResults handles empty list', () => {
    const merged = mergeChunkResults([], []);
    expect(merged.ok).toBe(true);
    expect(merged.chunks).toBe(0);
    expect(merged.createdIds).toEqual([]);
  });
});
