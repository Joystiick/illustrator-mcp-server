import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { register as registerExecuteScript } from './execute-script.js';
import { register as registerExecuteTask } from './execute-task.js';
import { register as registerExecuteCompound } from './execute-compound.js';
import { register as registerQueryItems } from './query-items.js';
import { register as registerGetDocumentContext } from './get-document-context.js';
import { register as registerListLibraries } from './list-libraries.js';
import { register as registerCapturePreview } from './capture-preview.js';
import { register as registerVlmDomMap } from './vlm-dom-map.js';
import { register as registerProbePoints } from './probe-points.js';
import { register as registerVerifyHypothesis } from './verify-hypothesis.js';
import { register as registerPathImportSvg } from './path-import-svg.js';
import { register as registerPathBoolean } from './path-boolean.js';
import { register as registerHistoryCheckpoints } from './history-checkpoints.js';
import { register as registerSetReference } from './set-reference.js';
import { register as registerPlaceFile } from './place-file.js';
import { register as registerAutoTagIds } from './auto-tag-ids.js';
import { register as registerPreflightAgent } from './preflight-agent.js';
import { register as registerGenerateField } from './generate-field.js';
import { register as registerSessionStash } from './session-stash.js';
import { register as registerRunSocTests } from './run-soc-tests.js';
import { register as registerGridQuery } from './grid-query.js';
import { register as registerSpatialQuery } from './spatial-query.js';
import { register as registerHeapDiagnostics } from './heap-diagnostics.js';
import { register as registerDocument } from './document.js';
import { register as registerCreateCurve } from './create-curve.js';
import { register as registerAlignDistribute } from './align-distribute.js';
import { register as registerExportDocument } from './export-document.js';
import { register as registerApplyPreset } from './apply-preset.js';
import { register as registerTextOps } from './text-ops.js';
import { register as registerApplyStyleBatch } from './apply-style-batch.js';
import { register as registerAssertLayout } from './assert-layout.js';
import { register as registerEvaluateFields } from './evaluate-fields.js';
import { register as registerClipMask } from './clip-mask.js';
import { register as registerLayerOps } from './layer-ops.js';
import { register as registerGetOrderedSelection } from './selection-ordered.js';
import { register as registerJournal } from './journal.js';
import { register as registerAnalyzeAssets } from './analyze-assets.js';
import { register as registerValidateOp } from './validate-op.js';
import { register as registerSnapshot } from './snapshot.js';
import { register as registerGeoIr } from './geo-ir.js';
import { registerIfPresent as registerTelemetryStatus } from './telemetry-status.js';

/** Agent-framework MCP tools (Phase 7). */
export const AGENT_TOOL_NAMES = [
  'execute_script',
  'execute_task',
  'execute_compound',
  'query_items',
  'get_document_context',
  'list_libraries',
  'capture_preview',
  'vlm_dom_map',
  'probe_points',
  'verify_hypothesis',
  'path_import_svg',
  'path_boolean',
  'history_checkpoints',
  'set_reference',
  'place_file',
  'auto_tag_ids',
  'preflight_agent',
  'generate_field',
  'session_stash',
  'run_soc_tests',
  'grid_query',
  'spatial_query',
  'heap_diagnostics',
  'document',
  'create_curve',
  'align_soc',
  'distribute_soc',
  'export_document',
  'apply_preset',
  'list_presets',
  'text_create',
  'text_set',
  'apply_style_batch',
  'assert_layout',
  'evaluate_fields',
  'clip_create',
  'layer_ops',
  'get_ordered_selection',
  'journal_summary',
  'journal_replay',
  'analyze_assets',
  'validate_op',
  'snapshot_capture',
  'snapshot_restore',
  'geo_ir_build',
  'telemetry_status',
] as const;

export function registerAgentTools(server: McpServer): void {
  registerExecuteScript(server);
  registerExecuteTask(server);
  registerExecuteCompound(server);
  registerQueryItems(server);
  registerGetDocumentContext(server);
  registerListLibraries(server);
  registerCapturePreview(server);
  registerVlmDomMap(server);
  registerProbePoints(server);
  registerVerifyHypothesis(server);
  registerPathImportSvg(server);
  registerPathBoolean(server);
  registerHistoryCheckpoints(server);
  registerSetReference(server);
  registerPlaceFile(server);
  registerAutoTagIds(server);
  registerPreflightAgent(server);
  registerGenerateField(server);
  registerSessionStash(server);
  registerRunSocTests(server);
  registerGridQuery(server);
  registerSpatialQuery(server);
  registerHeapDiagnostics(server);
  registerDocument(server);
  registerCreateCurve(server);
  registerAlignDistribute(server);
  registerExportDocument(server);
  registerApplyPreset(server);
  registerTextOps(server);
  registerApplyStyleBatch(server);
  registerAssertLayout(server);
  registerEvaluateFields(server);
  registerClipMask(server);
  registerLayerOps(server);
  registerGetOrderedSelection(server);
  registerJournal(server);
  registerAnalyzeAssets(server);
  registerValidateOp(server);
  registerSnapshot(server);
  registerGeoIr(server);
  registerTelemetryStatus(server);
}
