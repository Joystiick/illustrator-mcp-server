import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const JSX_BODY = `
var params = readParamsFile(PARAMS_PATH);
var doc = app.activeDocument;
var issues = [];
var items = collectTargets(doc, { type: "all" });
for (var i = 0; i < items.length; i++) {
  var entry = items[i];
  try {
    var item = entry.item || entry;
    var gb = item.geometricBounds;
    var w = gb[2] - gb[0];
    var h = gb[1] - gb[3];
    if (Math.abs(w) < 0.01 || Math.abs(h) < 0.01) {
      issues.push({ type: "zero_size", id: entry.id || entry.uuid, name: item.name });
    }
    if (item.typename === "TextFrame") {
      try {
        if (!item.contents || String(item.contents).replace(/\\s/g, "").length === 0) {
          issues.push({ type: "empty_text", id: entry.id || entry.uuid, name: item.name });
        }
      } catch (e2) {}
    }
    if (item.layer && item.layer.locked) {
      issues.push({ type: "locked_layer", layer: item.layer.name });
    }
  } catch (e) {}
}
writeResultFile(RESULT_PATH, internalOk({ issues: issues, count: issues.length }, "preflight_agent"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'preflight_agent',
    {
      title: 'Agent Preflight',
      description:
        'Lightweight jinkeda-style preflight (zero-size, empty text, locked layers). Complements preflight_check.',
      inputSchema: {
        artboard_index: z.number().optional(),
      },
      annotations: TOOL_ANNOTATIONS.preflight_agent,
    },
    async (params) =>
      runAgentJsx(JSX_BODY, params, {
        libraries: ['polyfills', 'contracts', 'item_ref', 'targets', 'validate'],
        operation: 'preflight_agent',
        activate: false,
      }),
  );
}
