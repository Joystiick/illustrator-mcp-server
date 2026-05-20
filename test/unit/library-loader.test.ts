import { describe, expect, it } from 'vitest';
import {
  resolveLibraries,
  SCRIPT_DEFAULT_INCLUDES,
  SOC_INCLUDES,
  SPATIAL_QUERY_INCLUDES,
  listAvailableLibraries,
} from '../../src/agent/library-loader.js';

describe('resolveLibraries', () => {
  it('orders dependencies before dependents (layout → geometry chain)', () => {
    const order = resolveLibraries(['layout']);
    const polyfillsIdx = order.indexOf('polyfills');
    const geometryIdx = order.indexOf('geometry');
    const layoutIdx = order.indexOf('layout');
    expect(polyfillsIdx).toBeGreaterThanOrEqual(0);
    expect(geometryIdx).toBeGreaterThan(polyfillsIdx);
    expect(layoutIdx).toBeGreaterThan(geometryIdx);
    expect(order).toContain('mcp_id');
    expect(order).toContain('heap');
    expect(order).toContain('targets');
  });

  it('deduplicates when multiple requested libs share dependencies', () => {
    const order = resolveLibraries(['polyfills', 'layout']);
    expect(order.filter((n) => n === 'polyfills')).toHaveLength(1);
    expect(order.indexOf('polyfills')).toBeLessThan(order.indexOf('layout'));
  });

  it('throws for unknown library names', () => {
    expect(() => resolveLibraries(['not_a_real_library'])).toThrow(
      /Unknown library: not_a_real_library/,
    );
  });

  it('resolves ops_layer without circular dependency errors', () => {
    const order = resolveLibraries(['ops_layer']);
    expect(order.indexOf('ops_core')).toBeLessThan(order.indexOf('ops_layer'));
    expect(order).toContain('contracts');
  });

  it('loads ops_journal after ops_core when both are needed', () => {
    const order = resolveLibraries(['ops_journal']);
    expect(order.indexOf('ops_core')).toBeLessThan(order.indexOf('ops_journal'));
  });
});

describe('library-loader constants', () => {
  it('SCRIPT_DEFAULT_INCLUDES lists expected defaults', () => {
    expect(SCRIPT_DEFAULT_INCLUDES).toEqual(
      expect.arrayContaining(['polyfills', 'geometry', 'layout', 'mcp_id']),
    );
    for (const name of SCRIPT_DEFAULT_INCLUDES) {
      expect(listAvailableLibraries()).toContain(name);
    }
  });

  it('SOC_INCLUDES is a superset used for task execution', () => {
    expect(SOC_INCLUDES.length).toBeGreaterThan(SCRIPT_DEFAULT_INCLUDES.length);
    expect(SOC_INCLUDES).toEqual(expect.arrayContaining(['task_pipeline', 'ops_core']));
    for (const name of SOC_INCLUDES) {
      expect(listAvailableLibraries()).toContain(name);
    }
  });

  it('SPATIAL_QUERY_INCLUDES extends QUERY_INCLUDES with heap for nearTo', () => {
    expect(SPATIAL_QUERY_INCLUDES).toEqual(
      expect.arrayContaining(['targets', 'task_pipeline', 'mcp_id', 'heap']),
    );
  });
});
