/**
 * Central MCP tool annotations for agent-layer tools (jinkeda base.py TOOL_ANNOTATIONS pattern).
 * Hints use worst-case capability per tool (P6).
 */

export type ToolHintProfile = {
  readOnlyHint: boolean;
  destructiveHint: boolean;
  idempotentHint: boolean;
  openWorldHint: boolean;
};

export const AGENT_READ_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const satisfies ToolHintProfile;

export const AGENT_WRITE_ANNOTATIONS = {
  readOnlyHint: false,
  destructiveHint: false,
  idempotentHint: false,
  openWorldHint: false,
} as const satisfies ToolHintProfile;

export const AGENT_DESTRUCTIVE_ANNOTATIONS = {
  readOnlyHint: false,
  destructiveHint: true,
  idempotentHint: false,
  openWorldHint: false,
} as const satisfies ToolHintProfile;

/** Scripts / document ops that may touch filesystem or external resources. */
export const AGENT_DESTRUCTIVE_OPEN_ANNOTATIONS = {
  readOnlyHint: false,
  destructiveHint: true,
  idempotentHint: false,
  openWorldHint: true,
} as const satisfies ToolHintProfile;

/** Reference overlay placement (replace/clear); idempotent re-place. */
export const AGENT_WRITE_IDEMPOTENT_OPEN_ANNOTATIONS = {
  readOnlyHint: false,
  destructiveHint: true,
  idempotentHint: true,
  openWorldHint: true,
} as const satisfies ToolHintProfile;

export const TOOL_ANNOTATIONS = {
  execute_script: AGENT_DESTRUCTIVE_OPEN_ANNOTATIONS,
  execute_task: AGENT_DESTRUCTIVE_ANNOTATIONS,
  execute_compound: AGENT_DESTRUCTIVE_ANNOTATIONS,
  query_items: AGENT_READ_ANNOTATIONS,
  get_document_context: AGENT_READ_ANNOTATIONS,
  list_libraries: AGENT_READ_ANNOTATIONS,
  telemetry_status: AGENT_READ_ANNOTATIONS,
  capture_preview: AGENT_READ_ANNOTATIONS,
  vlm_dom_map: AGENT_READ_ANNOTATIONS,
  probe_points: AGENT_READ_ANNOTATIONS,
  verify_hypothesis: AGENT_READ_ANNOTATIONS,
  preflight_agent: AGENT_READ_ANNOTATIONS,
  grid_query: AGENT_READ_ANNOTATIONS,
  spatial_query: AGENT_READ_ANNOTATIONS,
  list_presets: AGENT_READ_ANNOTATIONS,
  assert_layout: AGENT_READ_ANNOTATIONS,
  evaluate_fields: AGENT_READ_ANNOTATIONS,
  analyze_assets: AGENT_READ_ANNOTATIONS,
  validate_op: AGENT_READ_ANNOTATIONS,
  heap_diagnostics: AGENT_READ_ANNOTATIONS,
  get_ordered_selection: AGENT_READ_ANNOTATIONS,
  geo_ir_build: AGENT_WRITE_ANNOTATIONS,
  journal_summary: AGENT_READ_ANNOTATIONS,
  snapshot_capture: AGENT_READ_ANNOTATIONS,
  path_import_svg: AGENT_WRITE_ANNOTATIONS,
  path_boolean: AGENT_DESTRUCTIVE_ANNOTATIONS,
  history_checkpoints: AGENT_DESTRUCTIVE_ANNOTATIONS,
  snapshot_restore: AGENT_DESTRUCTIVE_ANNOTATIONS,
  journal_replay: AGENT_DESTRUCTIVE_ANNOTATIONS,
  layer_ops: AGENT_DESTRUCTIVE_ANNOTATIONS,
  run_soc_tests: AGENT_DESTRUCTIVE_ANNOTATIONS,
  document: AGENT_DESTRUCTIVE_OPEN_ANNOTATIONS,
  export_document: AGENT_DESTRUCTIVE_OPEN_ANNOTATIONS,
  set_reference: AGENT_WRITE_IDEMPOTENT_OPEN_ANNOTATIONS,
  place_file: AGENT_DESTRUCTIVE_OPEN_ANNOTATIONS,
  auto_tag_ids: AGENT_WRITE_ANNOTATIONS,
  session_stash: AGENT_WRITE_ANNOTATIONS,
  generate_field: AGENT_WRITE_ANNOTATIONS,
  create_curve: AGENT_WRITE_ANNOTATIONS,
  align_soc: AGENT_WRITE_ANNOTATIONS,
  distribute_soc: AGENT_WRITE_ANNOTATIONS,
  apply_preset: AGENT_WRITE_ANNOTATIONS,
  text_create: AGENT_WRITE_ANNOTATIONS,
  text_set: AGENT_WRITE_ANNOTATIONS,
  apply_style_batch: AGENT_WRITE_ANNOTATIONS,
  clip_create: AGENT_WRITE_ANNOTATIONS,
} as const satisfies Record<string, ToolHintProfile>;

export type AgentToolName = keyof typeof TOOL_ANNOTATIONS;
