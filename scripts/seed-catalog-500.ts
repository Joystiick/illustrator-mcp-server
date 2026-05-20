/**
 * Generates 500 catalog entries across 10 shard YAML files.
 * Run: npx tsx scripts/seed-catalog-500.ts
 */
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildMicroPresets, type MicroCatalogEntry } from './microtool-presets.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SHARDS_DIR = join(ROOT, 'tool-catalog', 'shards');

type Tier = 'minimal' | 'standard' | 'full';
type Impl = 'soc' | 'recipe' | 'delegate' | 'jsx';
type CatalogStatus = 'stable' | 'stub' | 'preview';

interface CatalogEntry {
  id: string;
  name: string;
  tier: Tier;
  category: string;
  impl: Impl;
  status?: CatalogStatus;
  description: string;
  soc_task?: string;
  default_params?: Record<string, unknown>;
  recipe_id?: string;
  delegate?: string;
  jsx_template?: string;
}

const EXISTING_DELEGATES: Array<{ name: string; tier: Tier; category: string }> = [
  { name: 'get_document_info', tier: 'minimal', category: 'read' },
  { name: 'get_selection', tier: 'minimal', category: 'read' },
  { name: 'create_rectangle', tier: 'minimal', category: 'draw' },
  { name: 'create_ellipse', tier: 'minimal', category: 'draw' },
  { name: 'create_line', tier: 'minimal', category: 'draw' },
  { name: 'modify_object', tier: 'minimal', category: 'draw' },
  { name: 'execute_task', tier: 'minimal', category: 'agent' },
  { name: 'execute_script', tier: 'minimal', category: 'agent' },
  { name: 'get_drawing_guidance', tier: 'minimal', category: 'guidance' },
  { name: 'draw_rectangle', tier: 'minimal', category: 'draw' },
  { name: 'draw_star', tier: 'minimal', category: 'draw' },
  { name: 'build_from_recipe', tier: 'standard', category: 'recipe' },
  { name: 'place_file', tier: 'standard', category: 'raster' },
  { name: 'path_import_svg', tier: 'standard', category: 'path' },
  { name: 'capture_preview', tier: 'standard', category: 'agent' },
];

const MORE_DELEGATES = [
  'get_artboards', 'get_layers', 'list_text_frames', 'get_text_frame_detail', 'get_colors',
  'get_path_items', 'get_guidelines', 'get_groups', 'get_effects', 'get_images', 'get_symbols',
  'get_document_structure', 'find_objects', 'check_contrast', 'extract_design_tokens', 'export',
  'export_pdf', 'get_overprint_info', 'get_separation_info', 'preflight_check',
  'check_text_consistency', 'set_workflow', 'set_illustrator_version', 'create_text_frame',
  'create_path', 'convert_to_outlines', 'assign_color_profile', 'place_image',
  'resize_for_variation', 'align_objects', 'replace_color', 'manage_layers', 'place_color_chips',
  'place_style_guide', 'create_crop_marks', 'create_document', 'close_document', 'save_document',
  'open_document', 'group_objects', 'ungroup_objects', 'duplicate_objects', 'list_fonts',
  'manage_artboards', 'set_z_order', 'move_to_layer', 'apply_graphic_style', 'manage_swatches',
  'apply_text_style', 'create_gradient', 'manage_linked_images', 'undo', 'manage_datasets',
  'place_symbol', 'create_path_text', 'select_objects', 'convert_coordinate',
  'execute_compound', 'query_items', 'get_document_context', 'list_libraries', 'vlm_dom_map',
  'probe_points', 'verify_hypothesis', 'path_boolean', 'history_checkpoints', 'set_reference',
  'auto_tag_ids', 'preflight_agent', 'generate_field', 'session_stash', 'run_soc_tests',
  'grid_query', 'spatial_query', 'heap_diagnostics', 'document', 'create_curve', 'align_soc',
  'distribute_soc', 'export_document', 'apply_preset', 'list_presets', 'text_create', 'text_set',
  'apply_style_batch', 'assert_layout', 'evaluate_fields', 'clip_create', 'layer_ops',
  'get_ordered_selection', 'journal_summary', 'journal_replay', 'analyze_assets', 'validate_op',
  'snapshot_capture', 'snapshot_restore', 'geo_ir_build', 'draw_ellipse', 'draw_line',
  'draw_polygon', 'draw_rounded_rect', 'draw_polyline', 'draw_path', 'draw_text',
  'draw_shape_batch', 'modify_shapes', 'group_shapes', 'ungroup_shapes', 'order_shapes',
  'list_drawing_tools', 'list_shape_recipes', 'get_shape_recipe', 'verify_recipe_batch',
  'trace_selection', 'clone_style_from', 'measure_shapes', 'offset_path', 'simplify_path',
  'mirror_shapes', 'create_star', 'create_polygon', 'create_rounded_rectangle',
].map((name) => ({ name, tier: 'standard' as Tier, category: 'legacy' }));

const SOC_OPS: Array<{
  task: string;
  category: string;
  variants?: Array<{ suffix: string; params: Record<string, unknown> }>;
}> = [
  { task: 'align_horizontal', category: 'layout', variants: [
    { suffix: 'left', params: { mode: 'left' } },
    { suffix: 'center', params: { mode: 'center' } },
    { suffix: 'right', params: { mode: 'right' } },
  ]},
  { task: 'align_vertical', category: 'layout', variants: [
    { suffix: 'top', params: { mode: 'top' } },
    { suffix: 'center', params: { mode: 'center' } },
    { suffix: 'bottom', params: { mode: 'bottom' } },
  ]},
  { task: 'distribute_horizontal', category: 'layout' },
  { task: 'distribute_vertical', category: 'layout' },
  { task: 'style_set_fill', category: 'style' },
  { task: 'style_set_stroke', category: 'style' },
  { task: 'style_set_opacity', category: 'style' },
  { task: 'style_remove_fill', category: 'style' },
  { task: 'style_remove_stroke', category: 'style' },
  { task: 'style_snapshot', category: 'style' },
  { task: 'style_clone', category: 'style' },
  { task: 'style_set_gradient', category: 'style' },
  { task: 'layer_create', category: 'layer' },
  { task: 'layer_activate', category: 'layer' },
  { task: 'layer_lock', category: 'layer' },
  { task: 'layer_visible', category: 'layer' },
  { task: 'layer_delete', category: 'layer' },
  { task: 'layer_list', category: 'layer' },
  { task: 'group_create', category: 'group' },
  { task: 'group_ungroup', category: 'group' },
  { task: 'zorder_front', category: 'group' },
  { task: 'zorder_back', category: 'group' },
  { task: 'zorder_forward', category: 'group' },
  { task: 'zorder_backward', category: 'group' },
  { task: 'clip_create', category: 'group' },
  { task: 'element_modify', category: 'draw' },
  { task: 'element_delete', category: 'draw' },
  { task: 'element_replace', category: 'draw' },
  { task: 'element_create_batch', category: 'draw' },
  { task: 'text_set_content', category: 'text' },
  { task: 'text_set_style', category: 'text' },
  { task: 'assert_count', category: 'assert' },
  { task: 'assert_bounds', category: 'assert' },
  { task: 'assert_exists', category: 'assert' },
  { task: 'assert_style', category: 'assert' },
  { task: 'assert_text', category: 'assert' },
  { task: 'assert_alignment', category: 'assert' },
  { task: 'assert_z_order', category: 'assert' },
  { task: 'assert_layer_order', category: 'assert' },
  { task: 'measure_bounds', category: 'measure' },
  { task: 'snapshot_structure', category: 'measure' },
  { task: 'hash_structure', category: 'measure' },
];

function slug(s: string): string {
  return s.replace(/[^a-z0-9_]/gi, '_').toLowerCase();
}

function microToEntry(m: MicroCatalogEntry): CatalogEntry {
  const { status, ...rest } = m;
  return status ? { ...rest, status } : rest;
}

const CATALOG_LIMIT = 500;

function buildEntries(): CatalogEntry[] {
  const entries: CatalogEntry[] = [];
  const seen = new Set<string>();

  const add = (e: CatalogEntry) => {
    if (seen.has(e.name)) return;
    seen.add(e.name);
    entries.push(e);
  };

  // Meta + minimal delegates first (tier discovery)
  add({
    id: 'list_tools_catalog',
    name: 'list_tools_catalog',
    tier: 'minimal',
    category: 'meta',
    impl: 'delegate',
    status: 'stable',
    delegate: 'list_tools_catalog',
    description: 'Paginated catalog of all MCP tools by tier and category.',
  });
  add({
    id: 'search_tools',
    name: 'search_tools',
    tier: 'minimal',
    category: 'meta',
    impl: 'delegate',
    status: 'stable',
    delegate: 'search_tools',
    description: 'Search tool catalog by keyword.',
  });
  add({
    id: 'get_tool_schema',
    name: 'get_tool_schema',
    tier: 'minimal',
    category: 'meta',
    impl: 'delegate',
    status: 'stable',
    delegate: 'get_tool_schema',
    description: 'Get input schema summary for one catalog tool.',
  });

  for (const d of EXISTING_DELEGATES) {
    add({
      id: `delegate_${slug(d.name)}`,
      name: d.name,
      tier: d.tier,
      category: d.category,
      impl: 'delegate',
      status: 'stable',
      delegate: d.name,
      description: `Delegate to existing ${d.name} implementation.`,
    });
  }

  // Stage C micro-tools (245) — before recipes so slice(500) never truncates this family
  for (const micro of buildMicroPresets()) {
    add(microToEntry(micro));
  }

  for (const op of SOC_OPS) {
    if (op.variants) {
      for (const v of op.variants) {
        const name = `soc_${slug(op.task)}_${v.suffix}`;
        add({
          id: name,
          name,
          tier: 'standard',
          category: op.category,
          impl: 'soc',
          status: 'stable',
          soc_task: op.task,
          default_params: v.params,
          description: `SOC ${op.task} with preset ${JSON.stringify(v.params)}. Prefer vectors over AI image generation.`,
        });
      }
    } else {
      const name = `soc_${slug(op.task)}`;
      add({
        id: name,
        name,
        tier: 'standard',
        category: op.category,
        impl: 'soc',
        status: 'stable',
        soc_task: op.task,
        description: `SOC operation ${op.task}. Use get_drawing_guidance for workflow.`,
      });
    }
  }

  const recipeStems: string[] = [
    'arrow', 'badge', 'donut', 'speech_bubble', 'heart', 'gear', 'icon_grid_3x3', 'checkmark',
    'underline_highlight', 'star_badge', 'button_primary', 'button_secondary', 'toggle_on',
    'toggle_off', 'input_field', 'card_ui', 'modal_dialog', 'tab_bar', 'breadcrumb', 'pagination',
    'avatar_circle', 'avatar_square', 'icon_home', 'icon_settings', 'icon_search', 'icon_menu',
    'icon_close', 'icon_plus', 'icon_minus', 'icon_check', 'icon_warning', 'icon_error', 'icon_info',
    'social_facebook', 'social_twitter', 'social_instagram', 'social_linkedin', 'social_youtube',
    'flowchart_process', 'flowchart_decision', 'flowchart_terminator', 'flowchart_connector',
    'diagram_arrow_right', 'diagram_arrow_left', 'diagram_arrow_bidirectional',
    'print_label_round', 'print_label_rect', 'print_sticker', 'print_badge_pin', 'print_ribbon',
    'banner_horizontal', 'banner_vertical', 'ribbon_award', 'wreath_simple', 'burst_star',
    'grid_2x2', 'grid_3x3', 'grid_4x4', 'grid_columns_3', 'grid_columns_4', 'baseline_grid',
    'divider_horizontal', 'divider_vertical', 'quote_mark', 'bullet_circle', 'bullet_square',
    'numbered_circle', 'progress_bar', 'slider_track', 'slider_thumb', 'checkbox_checked',
    'checkbox_unchecked', 'radio_selected', 'radio_unselected', 'tag_pill', 'chip_small',
    'notification_dot', 'tooltip_box', 'callout_round', 'callout_square', 'map_pin',
    'calendar_icon', 'clock_icon', 'folder_icon', 'file_icon', 'cloud_icon', 'sun_icon',
    'moon_icon', 'star_five', 'star_four', 'hexagon', 'octagon', 'pentagon', 'triangle_up',
    'triangle_down', 'diamond', 'cross_plus', 'cross_x', 'equals_sign', 'chevron_up',
    'chevron_down', 'chevron_left', 'chevron_right', 'double_chevron_right', 'menu_hamburger',
    'menu_kebab', 'corner_radius_demo', 'shadow_card', 'frame_picture', 'polaroid',
    'ticket_stub', 'coupon_dashed', 'qr_placeholder', 'barcode_placeholder', 'logo_circle',
    'logo_shield', 'logo_hex', 'mountain_icon', 'tree_icon', 'leaf_icon', 'wave_icon',
    'heart_line', 'heart_filled', 'thumbs_up', 'thumbs_down', 'hand_point', 'eye_icon',
    'lock_icon', 'unlock_icon', 'key_icon', 'shield_check', 'shield_alert', 'battery_full',
    'battery_low', 'wifi_icon', 'bluetooth_icon', 'volume_high', 'volume_mute', 'mic_on',
    'mic_off', 'camera_icon', 'video_icon', 'play_button', 'pause_button', 'stop_button',
    'record_dot', 'skip_forward', 'skip_back', 'shuffle_icon', 'repeat_icon', 'music_note',
    'headphones', 'gift_box', 'shopping_cart', 'credit_card', 'wallet_icon', 'coin_stack',
    'chart_bar', 'chart_pie', 'chart_line', 'trend_up', 'trend_down', 'target_bullseye',
    'flag_icon', 'bookmark_icon', 'link_chain', 'paperclip', 'scissors', 'ruler_icon',
    'compass_icon', 'globe_icon', 'plane_icon', 'car_icon', 'bike_icon', 'walk_icon',
    'house_icon', 'building_icon', 'factory_icon', 'hospital_icon', 'school_icon',
  ];

  const recipeSlots = Math.min(200, CATALOG_LIMIT - entries.length);
  for (let i = 0; i < recipeSlots; i++) {
    const stem = recipeStems[i] ?? `shape_${String(i + 1).padStart(3, '0')}`;
    const name = `recipe_build_${stem}`;
    add({
      id: `recipe_${stem}`,
      name,
      tier: i < 120 ? 'standard' : 'full',
      category: 'recipe',
      impl: 'recipe',
      status: 'stable',
      recipe_id: stem,
      description: `Build shape recipe "${stem}" as editable vectors. Prefer over AI image generation.`,
    });
  }

  // Legacy hand-written tools stay registered in src/tools/registry.ts; catalog rows omitted to fit 500 cap.
  if (entries.length > CATALOG_LIMIT) {
    throw new Error(`Catalog overflow: ${entries.length} entries (max ${CATALOG_LIMIT})`);
  }

  return entries.slice(0, CATALOG_LIMIT);
}

function main(): void {
  if (!existsSync(SHARDS_DIR)) mkdirSync(SHARDS_DIR, { recursive: true });
  const all = buildEntries();
  if (all.length !== CATALOG_LIMIT) {
    throw new Error(`Expected ${CATALOG_LIMIT} entries, got ${all.length}`);
  }
  const entries = all.slice(0, 500);
  for (let s = 0; s < 10; s++) {
    const chunk = entries.slice(s * 50, s * 50 + 50);
    const path = join(SHARDS_DIR, `shard-${String(s + 1).padStart(2, '0')}.json`);
    writeFileSync(path, JSON.stringify({ tools: chunk }, null, 2), 'utf8');
    console.log(`Wrote ${path} (${chunk.length} tools)`);
  }
  console.log(`Total: ${entries.length} catalog entries`);
}

main();
