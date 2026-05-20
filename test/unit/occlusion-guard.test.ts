import { describe, expect, it } from 'vitest';
import {
  artboardArea,
  checkModalRisk,
  checkOcclusion,
  checkSelectionComplexity,
  formatAbortMessage,
  intersectionArea,
  SELECTION_COMPLEXITY_WARN,
  type LayerMeta,
  type TopLayerItem,
} from '../../src/vlm/occlusion-guard.js';

const AB_RECT: [number, number, number, number] = [0, 0, 800, -400];

function makeLayers(
  ...specs: Array<[string, boolean, boolean, number]>
): LayerMeta[] {
  return specs.map(([name, visible, locked, itemCount], index) => ({
    name,
    index,
    visible,
    locked,
    itemCount,
  }));
}

function makeItem(overrides: Partial<TopLayerItem> = {}): TopLayerItem {
  return {
    name: 'item',
    typename: 'PathItem',
    layerName: 'Layer 1',
    layerIndex: 0,
    opacity: 100,
    filled: true,
    stroked: false,
    blendingMode: 'Normal',
    clipped: false,
    fillColorHex: null,
    bounds: [0, 0, 100, -100],
    coverRatio: 0.1,
    mcpId: null,
    ...overrides,
  };
}

describe('occlusion geometry', () => {
  it('computes Y-up intersection area', () => {
    expect(intersectionArea([0, 0, 800, -400], AB_RECT)).toBeCloseTo(800 * 400);
    expect(intersectionArea([0, 0, 400, -400], AB_RECT)).toBeCloseTo(400 * 400);
    expect(intersectionArea([900, 0, 1000, -100], AB_RECT)).toBe(0);
    expect(artboardArea(AB_RECT)).toBeCloseTo(800 * 400);
  });
});

describe('checkOcclusion', () => {
  it('detects Q003 and Q001 for sky topmost with full cover', () => {
    const layers = makeLayers(['Sky', true, false, 1], ['Body', true, false, 3]);
    const items = [
      makeItem({
        name: 'sky_bg',
        bounds: [0, 0, 800, -400],
        coverRatio: 0.99,
        layerName: 'Sky',
        layerIndex: 0,
      }),
    ];
    const result = checkOcclusion(layers, items, AB_RECT, 5);
    expect(result.ok).toBe(false);
    expect(result.findings.map((f) => f.code)).toContain('Q003');
    expect(result.findings.map((f) => f.code)).toContain('Q001');
    expect(result.suggestedFix.length).toBeGreaterThan(0);
  });

  it('passes when background layer is not topmost', () => {
    const layers = makeLayers(
      ['Windows', true, false, 2],
      ['Body', true, false, 3],
      ['Sky', true, false, 1],
    );
    const items = [
      makeItem({
        name: 'fuselage',
        bounds: [100, -50, 700, -350],
        coverRatio: 0.35,
        layerName: 'Windows',
        layerIndex: 0,
      }),
    ];
    const result = checkOcclusion(layers, items, AB_RECT, 6);
    expect(result.ok).toBe(true);
    expect(result.findings).toHaveLength(0);
  });

  it('bypasses single-item documents', () => {
    const layers = makeLayers(['Sky', true, false, 1]);
    const items = [
      makeItem({
        name: 'sky_bg',
        bounds: [0, 0, 800, -400],
        coverRatio: 0.99,
        layerName: 'Sky',
      }),
    ];
    const result = checkOcclusion(layers, items, AB_RECT, 1);
    expect(result.ok).toBe(true);
    expect(result.diagnostics.bypass).toBe('single_item');
  });

  it('warns on Q004 for non-normal blend full cover', () => {
    const layers = makeLayers(['Tint', true, false, 1], ['Body', true, false, 3]);
    const items = [
      makeItem({
        name: 'tint_overlay',
        bounds: [0, 0, 800, -400],
        coverRatio: 0.95,
        blendingMode: 'Multiply',
        layerName: 'Tint',
      }),
    ];
    const result = checkOcclusion(layers, items, AB_RECT, 5);
    expect(result.ok).toBe(true);
    expect(result.findings).toHaveLength(1);
    expect(result.findings[0].code).toBe('Q004');
    expect(result.findings[0].severity).toBe('warn');
  });

  it('skips plain GroupItem with large bbox', () => {
    const layers = makeLayers(['Layer 1', true, false, 2]);
    const items = [
      makeItem({
        name: 'big_group',
        typename: 'GroupItem',
        bounds: [0, 0, 800, -400],
        coverRatio: 0.99,
        filled: false,
        clipped: false,
      }),
    ];
    const result = checkOcclusion(layers, items, AB_RECT, 5);
    expect(result.ok).toBe(true);
  });
});

describe('host readiness warnings', () => {
  it('warns on large selection and document complexity', () => {
    const warnings = checkSelectionComplexity(
      SELECTION_COMPLEXITY_WARN,
      5000,
    );
    expect(warnings.length).toBe(2);
  });

  it('reports modal risk', () => {
    const msg = checkModalRisk(true, 'User cancelled');
    expect(msg).toMatch(/Modal/);
    expect(msg).toMatch(/C002/);
  });
});

describe('formatAbortMessage', () => {
  it('includes abort header and action', () => {
    const msg = formatAbortMessage({
      ok: false,
      findings: [
        {
          code: 'Q001',
          severity: 'abort',
          offender: { name: 'sky_bg' },
          message: "'sky_bg' covers 99% of artboard",
        },
      ],
      diagnostics: {},
      suggestedFix: [],
    });
    expect(msg).toMatch(/PREVIEW ABORTED/);
    expect(msg).toMatch(/Q001/);
    expect(msg).toMatch(/ACTION REQUIRED/);
  });
});
