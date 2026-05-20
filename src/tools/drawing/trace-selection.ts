import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runAgentJsx } from '../agent/shared.js';
import { VECTOR_FIRST_TOOL_HINT } from './shared-schemas.js';

const TRACE_SELECTION_JSX = `
var doc = app.activeDocument;
if (!doc || doc.selection.length === 0) {
  writeResultFile(RESULT_PATH, internalErr(new Error("Select a placed or raster item to trace"), "trace_selection"));
} else {
  var item = doc.selection[0];
  var traceWarnings = [];
  doc.selection = null;
  item.selected = true;
  var plugin = item.trace();
  var presetName = params.trace_preset || null;
  if (presetName) {
    try { plugin.tracing.tracingOptions.loadFromPreset(presetName); }
    catch (pe) { traceWarnings.push("Preset not found: " + presetName); }
  }
  app.redraw();
  var group = null;
  if (params.trace_expand !== false) {
    for (var tr = 0; tr < 20; tr++) {
      try { group = plugin.tracing.expandTracing(); break; }
      catch (tex) { $$.sleep(500); app.redraw(); }
    }
    if (!group) {
      writeResultFile(RESULT_PATH, internalErr(new Error("expandTracing failed"), "trace_selection"));
    } else {
      var traceId = "trace:" + (new Date()).getTime();
      group.note = "@mcp:id=" + traceId;
      writeResultFile(RESULT_PATH, internalOk({ trace_id: traceId, trace_warnings: traceWarnings }, "trace_selection"));
    }
  } else {
    writeResultFile(RESULT_PATH, internalOk({ live_trace: true, trace_warnings: traceWarnings }, "trace_selection"));
  }
}
`;

export function register(server: McpServer): void {
  server.registerTool(
    'trace_selection',
    {
      title: 'Trace Selection',
      description: `${VECTOR_FIRST_TOOL_HINT} Image Trace on the current selection (placed/raster).`,
      inputSchema: {
        trace_preset: z.string().optional(),
        trace_expand: z.boolean().optional().default(true),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      return runAgentJsx(TRACE_SELECTION_JSX, params, {
        libraries: ['polyfills', 'mcp_id'],
        operation: 'trace_selection',
        activate: true,
      });
    },
  );
}
