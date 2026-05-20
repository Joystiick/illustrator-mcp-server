/**
 * Stage C micro-tool catalog presets (~245 entries).
 * Used by scripts/seed-catalog-500.ts — not imported at runtime.
 */

export type CatalogStatus = 'stable' | 'preview' | 'stub';
export type Tier = 'minimal' | 'standard' | 'full';
export type Impl = 'soc' | 'recipe' | 'delegate' | 'jsx';

export interface MicroCatalogEntry {
  id: string;
  name: string;
  tier: Tier;
  category: string;
  impl: Impl;
  description: string;
  status: CatalogStatus;
  soc_task?: string;
  default_params?: Record<string, unknown>;
  delegate?: string;
  jsx_template?: string;
}

const VECTOR_NOTE = ' Vector-first; use get_drawing_guidance.';

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/** Curated RGB fills for fill_set_01..35 */
const FILL_RGB: Array<[number, number, number]> = [
  [0, 0, 0],
  [255, 255, 255],
  [231, 76, 60],
  [46, 204, 113],
  [52, 152, 219],
  [155, 89, 182],
  [241, 196, 15],
  [230, 126, 34],
  [26, 188, 156],
  [149, 165, 166],
  [44, 62, 80],
  [192, 57, 43],
  [39, 174, 96],
  [41, 128, 185],
  [142, 68, 173],
  [243, 156, 18],
  [211, 84, 0],
  [22, 160, 133],
  [127, 140, 141],
  [52, 73, 94],
  [255, 99, 132],
  [54, 162, 235],
  [255, 206, 86],
  [75, 192, 192],
  [153, 102, 255],
  [255, 159, 64],
  [199, 199, 199],
  [83, 102, 255],
  [255, 99, 255],
  [99, 255, 132],
  [0, 122, 204],
  [204, 0, 102],
  [102, 204, 0],
  [204, 102, 0],
  [128, 0, 128],
];

const TEXT_FONTS = [
  'ArialMT',
  'Helvetica',
  'TimesNewRomanPSMT',
  'CourierNewPSMT',
  'Georgia',
  'Verdana',
  'TrebuchetMS',
  'PalatinoLinotype-Roman',
];

function buildTextPresets(): MicroCatalogEntry[] {
  const out: MicroCatalogEntry[] = [];
  for (let i = 1; i <= 40; i++) {
    const name = `text_set_${pad2(i)}`;
    const fontSize = 8 + ((i - 1) % 12) * 2;
    const fontName = TEXT_FONTS[(i - 1) % TEXT_FONTS.length];
    const hue = ((i - 1) * 37) % 360;
    const r = Math.round(127 + 127 * Math.sin((hue * Math.PI) / 180));
    const g = Math.round(127 + 127 * Math.sin(((hue + 120) * Math.PI) / 180));
    const b = Math.round(127 + 127 * Math.sin(((hue + 240) * Math.PI) / 180));
    out.push({
      id: name,
      name,
      tier: 'full',
      category: 'text',
      impl: 'soc',
      status: 'stable',
      soc_task: 'text_set_style',
      default_params: { fontSize, fontName, r, g, b },
      description: `Set text style preset ${i}: ${fontSize}pt ${fontName}, RGB(${r},${g},${b}).${VECTOR_NOTE}`,
    });
  }
  return out;
}

function buildFillPresets(): MicroCatalogEntry[] {
  const out: MicroCatalogEntry[] = [];
  for (let i = 1; i <= 35; i++) {
    const name = `fill_set_${pad2(i)}`;
    const [r, g, b] = FILL_RGB[i - 1] ?? [(i * 7) % 256, (i * 13) % 256, (i * 19) % 256];
    out.push({
      id: name,
      name,
      tier: 'full',
      category: 'style',
      impl: 'soc',
      status: 'stable',
      soc_task: 'style_set_fill',
      default_params: { r, g, b },
      description: `Apply fill RGB(${r}, ${g}, ${b}) to selection targets.${VECTOR_NOTE}`,
    });
  }
  return out;
}

function buildTransformPresets(): MicroCatalogEntry[] {
  const presets: Array<Record<string, unknown>> = [];
  for (let i = 0; i < 30; i++) {
    const k = i % 6;
    if (k === 0) presets.push({ rotation: (i + 1) * 15 });
    else if (k === 1) presets.push({ scaleX: 1 + (i % 5) * 0.1, scaleY: 1 + (i % 5) * 0.1 });
    else if (k === 2) presets.push({ x: (i % 10) * 10, y: (i % 8) * 8 });
    else if (k === 3) presets.push({ width: 100 + i * 4, height: 50 + i * 2 });
    else if (k === 4) presets.push({ rotation: -((i % 12) + 1) * 10, scaleX: 0.9 });
    else presets.push({ x: i * 5, y: i * 3, rotation: i * 3 });
  }
  const out: MicroCatalogEntry[] = [];
  for (let i = 1; i <= 30; i++) {
    const name = `transform_${pad2(i)}`;
    const params = presets[i - 1];
    const keys = Object.keys(params).join(', ');
    out.push({
      id: name,
      name,
      tier: 'full',
      category: 'transform',
      impl: 'soc',
      status: 'stable',
      soc_task: 'element_modify',
      default_params: params,
      description: `Transform selection via element_modify (${keys}).${VECTOR_NOTE}`,
    });
  }
  return out;
}

const PATH_OP_STABLE: Array<{ delegate: string; description: string }> = [
  { delegate: 'path_boolean', description: 'Boolean paths (union/subtract/intersect/xor) on selection.' },
  { delegate: 'offset_path', description: 'Offset selected paths by distance preset.' },
  { delegate: 'simplify_path', description: 'Simplify selected path geometry.' },
  { delegate: 'path_import_svg', description: 'Import SVG path data into the document.' },
  { delegate: 'convert_to_outlines', description: 'Convert text/selection to vector outlines.' },
];

function buildPathOpPresets(): MicroCatalogEntry[] {
  const out: MicroCatalogEntry[] = [];
  for (let i = 1; i <= 25; i++) {
    const name = `path_op_${pad2(i)}`;
    if (i <= PATH_OP_STABLE.length) {
      const s = PATH_OP_STABLE[i - 1];
      out.push({
        id: name,
        name,
        tier: 'full',
        category: 'path',
        impl: 'delegate',
        status: 'stable',
        delegate: s.delegate,
        description: `${s.description}${VECTOR_NOTE}`,
      });
    } else {
      out.push({
        id: name,
        name,
        tier: 'full',
        category: 'path',
        impl: 'jsx',
        status: 'stub',
        jsx_template: `${name}.jsx.inc`,
        description: `[STUB] Path operation preset ${i} — not yet implemented.${VECTOR_NOTE}`,
      });
    }
  }
  return out;
}

const READ_DELEGATES = [
  'get_document_info',
  'get_selection',
  'get_artboards',
  'get_layers',
  'list_text_frames',
  'get_text_frame_detail',
  'get_colors',
  'get_path_items',
  'get_guidelines',
  'get_groups',
  'get_effects',
  'get_images',
  'get_symbols',
  'get_document_structure',
  'find_objects',
  'check_contrast',
  'extract_design_tokens',
  'get_overprint_info',
  'get_separation_info',
  'get_ordered_selection',
  'query_items',
  'get_document_context',
  'list_libraries',
  'capture_preview',
  'preflight_check',
  'check_text_consistency',
  'get_document_info',
  'get_selection',
  'get_artboards',
  'get_layers',
  'list_text_frames',
  'get_text_frame_detail',
  'get_colors',
  'get_path_items',
  'get_guidelines',
  'get_groups',
  'get_effects',
  'get_images',
  'get_symbols',
  'get_document_structure',
  'find_objects',
  'check_contrast',
  'extract_design_tokens',
  'get_overprint_info',
  'get_separation_info',
  'get_ordered_selection',
  'query_items',
  'get_document_context',
  'list_libraries',
  'capture_preview',
];

function buildReadGetPresets(): MicroCatalogEntry[] {
  const out: MicroCatalogEntry[] = [];
  for (let i = 1; i <= 50; i++) {
    const name = `read_get_${pad2(i)}`;
    const delegate = READ_DELEGATES[i - 1] ?? 'get_document_info';
    out.push({
      id: name,
      name,
      tier: 'full',
      category: 'read',
      impl: 'delegate',
      status: 'stable',
      delegate,
      description: `Read document state via ${delegate} (preset ${i}).${VECTOR_NOTE}`,
    });
  }
  return out;
}

const EXPORT_DELEGATES = [
  'export',
  'export_pdf',
  'export_document',
  'export',
  'export_pdf',
  'export_document',
  'export',
  'export_pdf',
  'export_document',
  'export',
  'export_pdf',
  'export_document',
  'export',
  'export_pdf',
  'export_document',
  'export',
  'export_pdf',
  'export_document',
  'export',
  'export_pdf',
  'export_document',
  'export',
  'export_pdf',
  'export_document',
  'export',
];

function buildExportPresetPresets(): MicroCatalogEntry[] {
  const out: MicroCatalogEntry[] = [];
  for (let i = 1; i <= 25; i++) {
    const name = `export_preset_${pad2(i)}`;
    const delegate = EXPORT_DELEGATES[i - 1] ?? 'export';
    out.push({
      id: name,
      name,
      tier: 'full',
      category: 'export',
      impl: 'delegate',
      status: 'stable',
      delegate,
      description: `Export via ${delegate} (preset ${i}).${VECTOR_NOTE}`,
    });
  }
  return out;
}

function buildEffectApplyPresets(): MicroCatalogEntry[] {
  const out: MicroCatalogEntry[] = [];
  for (let i = 1; i <= 20; i++) {
    const name = `effect_apply_${pad2(i)}`;
    const opacity = Math.max(5, Math.min(100, 100 - (i - 1) * 5));
    out.push({
      id: name,
      name,
      tier: 'full',
      category: 'effect',
      impl: 'jsx',
      status: 'stub',
      jsx_template: `${name}.jsx.inc`,
      description: `[STUB] Effect preset ${i} — will map to style_set_opacity (${opacity}%) when appearance APIs ship.${VECTOR_NOTE}`,
    });
  }
  return out;
}

const ARTBOARD_STABLE: Array<{ delegate: string; description: string }> = [
  { delegate: 'get_artboards', description: 'List artboards in the active document.' },
  { delegate: 'manage_artboards', description: 'Create, resize, or reorder artboards.' },
  { delegate: 'create_document', description: 'Create a new document with artboard preset dimensions.' },
];

function buildArtboardPresets(): MicroCatalogEntry[] {
  const out: MicroCatalogEntry[] = [];
  for (let i = 1; i <= 20; i++) {
    const name = `artboard_${pad2(i)}`;
    if (i <= ARTBOARD_STABLE.length) {
      const s = ARTBOARD_STABLE[i - 1];
      out.push({
        id: name,
        name,
        tier: 'full',
        category: 'artboard',
        impl: 'delegate',
        status: 'stable',
        delegate: s.delegate,
        description: `${s.description}${VECTOR_NOTE}`,
      });
    } else {
      out.push({
        id: name,
        name,
        tier: 'full',
        category: 'artboard',
        impl: 'jsx',
        status: 'stub',
        jsx_template: `${name}.jsx.inc`,
        description: `[STUB] Artboard preset ${i} — not yet implemented.${VECTOR_NOTE}`,
      });
    }
  }
  return out;
}

/** ~245 micro-tool catalog rows for Stage C. */
export function buildMicroPresets(): MicroCatalogEntry[] {
  return [
    ...buildTextPresets(),
    ...buildFillPresets(),
    ...buildTransformPresets(),
    ...buildPathOpPresets(),
    ...buildReadGetPresets(),
    ...buildExportPresetPresets(),
    ...buildEffectApplyPresets(),
    ...buildArtboardPresets(),
  ];
}
