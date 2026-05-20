import { describe, it, expect } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';

// common.jsx を読み込んでテスト用にロードする
// ExtendScript (ES3) の関数を Node.js 環境でテストするため、
// テストコード内でのみ動的評価を使用（プロダクションコードではない）
const jsxPath = path.resolve(__dirname, '../../src/jsx/helpers/common.jsx');
const jsxCode = fs.readFileSync(jsxPath, 'utf-8');

// ExtendScript のグローバルオブジェクトをモック
const wrappedCode = `
  // Mock ExtendScript globals
  var TextType = { POINTTEXT: 1, AREATEXT: 2, PATHTEXT: 3 };

  ${jsxCode}

  return {
    resolveTargetLayer: resolveTargetLayer,
    webToAiPoint: webToAiPoint,
    getParentLayerName: getParentLayerName,
    getTextKind: getTextKind,
    iterateAllItems: iterateAllItems,
    extractUUIDFromNote: extractUUIDFromNote,
    extractMcpIdFromNote: extractMcpIdFromNote,
    ensureUUID: ensureUUID,
    findItemByUUID: findItemByUUID,
  };
`;

// eslint-disable-next-line no-new-func -- test-only: evaluating ES3 ExtendScript helpers in Node.js (same pattern as json-stringify.test.ts)
const factory = new Function(wrappedCode); // NOSONAR
const helpers = factory() as {
  resolveTargetLayer: (doc: unknown, layerName: string | null) => unknown;
  webToAiPoint: (x: number, y: number, coordSystem: string, artboardRect: number[] | null) => number[];
  getParentLayerName: (item: unknown) => string;
  getTextKind: (tf: unknown) => string;
  iterateAllItems: (container: unknown, callback: (item: unknown) => void) => void;
  extractUUIDFromNote: (note: string) => string;
  extractMcpIdFromNote: (note: string) => string;
  ensureUUID: (pageItem: { note?: string }) => string;
  findItemByUUID: (uuid: string) => unknown;
};

const SAMPLE_UUID = '550e8400-e29b-41d4-a716-446655440000';

describe('extractUUIDFromNote', () => {
  it('returns UUID from plain note', () => {
    expect(helpers.extractUUIDFromNote(SAMPLE_UUID)).toBe(SAMPLE_UUID);
  });

  it('returns UUID from note with metadata', () => {
    expect(helpers.extractUUIDFromNote(`${SAMPLE_UUID}::role=logo`)).toBe(SAMPLE_UUID);
  });

  it('returns empty when note does not start with UUID', () => {
    expect(helpers.extractUUIDFromNote(`@mcp:id=${SAMPLE_UUID}`)).toBe('');
  });
});

describe('extractMcpIdFromNote', () => {
  it('returns id from @mcp:id tag', () => {
    expect(helpers.extractMcpIdFromNote(`@mcp:id=elem_42`)).toBe('elem_42');
  });

  it('returns id when tag is appended after UUID metadata', () => {
    expect(helpers.extractMcpIdFromNote(`${SAMPLE_UUID} @mcp:id=${SAMPLE_UUID}`)).toBe(
      SAMPLE_UUID,
    );
  });

  it('returns empty when tag is absent', () => {
    expect(helpers.extractMcpIdFromNote(SAMPLE_UUID)).toBe('');
  });
});

describe('ensureUUID', () => {
  it('returns existing ie3jp UUID and adds @mcp:id when missing', () => {
    const item = { note: SAMPLE_UUID };
    expect(helpers.ensureUUID(item)).toBe(SAMPLE_UUID);
    expect(item.note).toBe(`${SAMPLE_UUID} @mcp:id=${SAMPLE_UUID}`);
  });

  it('returns jinkeda @mcp:id when no UUID at note head', () => {
    const item = { note: '@mcp:id=elem_99' };
    expect(helpers.ensureUUID(item)).toBe('elem_99');
    expect(item.note).toBe('@mcp:id=elem_99');
  });

  it('assigns both formats when note is empty', () => {
    const item: { note?: string } = { note: '' };
    const id = helpers.ensureUUID(item);
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(item.note).toBe(`${id} @mcp:id=${id}`);
  });

  it('does not replace an existing @mcp:id tag', () => {
    const item = { note: `${SAMPLE_UUID} @mcp:id=other_id` };
    expect(helpers.ensureUUID(item)).toBe(SAMPLE_UUID);
    expect(item.note).toBe(`${SAMPLE_UUID} @mcp:id=other_id`);
  });
});

describe('findItemByUUID', () => {
  const mockApp = {
    activeDocument: {
      layers: {
        length: 1,
        0: {
          pageItems: {
            length: 2,
            0: { note: SAMPLE_UUID, typename: 'PathItem', name: 'ie3jp-item' },
            1: { note: '@mcp:id=soc_only', typename: 'PathItem', name: 'soc-item' },
          },
        },
      },
    },
  };

  beforeEach(() => {
    (globalThis as { app?: unknown }).app = mockApp;
  });

  afterEach(() => {
    delete (globalThis as { app?: unknown }).app;
  });

  it('finds item by ie3jp UUID at note head', () => {
    const item = helpers.findItemByUUID(SAMPLE_UUID) as { name: string };
    expect(item.name).toBe('ie3jp-item');
  });

  it('finds item by jinkeda @mcp:id only', () => {
    const item = helpers.findItemByUUID('soc_only') as { name: string };
    expect(item.name).toBe('soc-item');
  });

  it('returns null when id is unknown', () => {
    expect(helpers.findItemByUUID('missing-id')).toBeNull();
  });
});

describe('webToAiPoint', () => {
  it('returns original coords for document coordinate system', () => {
    const result = helpers.webToAiPoint(100, 200, 'document', null);
    expect(result).toEqual([100, 200]);
  });

  it('converts artboard-web coords with artboard rect', () => {
    const abRect = [50, 800, 650, 0]; // [left, top, right, bottom]
    const result = helpers.webToAiPoint(10, 20, 'artboard-web', abRect);
    expect(result).toEqual([60, 780]); // [50+10, 800+(-20)]
  });

  it('returns original coords when artboard-web but no rect', () => {
    const result = helpers.webToAiPoint(100, 200, 'artboard-web', null);
    expect(result).toEqual([100, 200]);
  });
});

describe('getParentLayerName', () => {
  it('returns layer name when parent is a Layer', () => {
    const item = { parent: { typename: 'Layer', name: 'Background' } };
    expect(helpers.getParentLayerName(item)).toBe('Background');
  });

  it('walks up to find Layer through groups', () => {
    const item = {
      parent: {
        typename: 'GroupItem',
        parent: { typename: 'Layer', name: 'Icons' },
      },
    };
    expect(helpers.getParentLayerName(item)).toBe('Icons');
  });

  it('returns empty string when no Layer found', () => {
    const item = { parent: null };
    expect(helpers.getParentLayerName(item)).toBe('');
  });
});

describe('getTextKind', () => {
  it('returns "point" for POINTTEXT', () => {
    expect(helpers.getTextKind({ kind: 1 })).toBe('point');
  });

  it('returns "area" for AREATEXT', () => {
    expect(helpers.getTextKind({ kind: 2 })).toBe('area');
  });

  it('returns "path" for PATHTEXT', () => {
    expect(helpers.getTextKind({ kind: 3 })).toBe('path');
  });

  it('returns "unknown" for unrecognized kind', () => {
    expect(helpers.getTextKind({ kind: 99 })).toBe('unknown');
  });

  it('returns "unknown" when kind throws', () => {
    const tf = {
      get kind() {
        throw new Error('no kind');
      },
    };
    expect(helpers.getTextKind(tf)).toBe('unknown');
  });
});

describe('resolveTargetLayer', () => {
  it('returns activeLayer when layerName is falsy', () => {
    const doc = { activeLayer: { name: 'Layer 1' } };
    expect(helpers.resolveTargetLayer(doc, null)).toBe(doc.activeLayer);
  });

  it('returns existing layer by name', () => {
    const existingLayer = { name: 'Icons' };
    const doc = {
      activeLayer: { name: 'Layer 1' },
      layers: {
        getByName: (name: string) => {
          if (name === 'Icons') return existingLayer;
          throw new Error('not found');
        },
      },
    };
    expect(helpers.resolveTargetLayer(doc, 'Icons')).toBe(existingLayer);
  });

  it('creates new layer when name not found', () => {
    const newLayer = { name: '' };
    const doc = {
      activeLayer: { name: 'Layer 1' },
      layers: {
        getByName: () => {
          throw new Error('not found');
        },
        add: () => newLayer,
      },
    };
    const result = helpers.resolveTargetLayer(doc, 'NewLayer') as { name: string };
    expect(result).toBe(newLayer);
    expect(result.name).toBe('NewLayer');
  });
});

describe('iterateAllItems', () => {
  it('iterates flat items', () => {
    const items: string[] = [];
    const container = {
      pageItems: {
        length: 3,
        0: { typename: 'PathItem', name: 'a' },
        1: { typename: 'PathItem', name: 'b' },
        2: { typename: 'PathItem', name: 'c' },
      },
    };
    helpers.iterateAllItems(container, (item: unknown) => {
      items.push((item as { name: string }).name);
    });
    expect(items).toEqual(['a', 'b', 'c']);
  });

  it('recurses into GroupItems', () => {
    const items: string[] = [];
    const container = {
      pageItems: {
        length: 2,
        0: { typename: 'PathItem', name: 'top' },
        1: {
          typename: 'GroupItem',
          name: 'group',
          pageItems: {
            length: 1,
            0: { typename: 'PathItem', name: 'nested' },
          },
        },
      },
    };
    helpers.iterateAllItems(container, (item: unknown) => {
      items.push((item as { name: string }).name);
    });
    expect(items).toEqual(['top', 'group', 'nested']);
  });
});
