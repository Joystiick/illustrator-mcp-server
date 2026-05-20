import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const JSX_BODY = `
var params = readParamsFile(PARAMS_PATH);
if (params.mode === "off") {
  writeResultFile(RESULT_PATH, internalOk({ skipped: true }, "auto_tag_ids"));
} else {
  var doc = app.activeDocument;
  var collection = params.scope === "document" ? doc.pageItems : doc.activeLayer.pageItems;
  var tagged = 0;
  var assigned = [];
  var cap = params.cap || 200;
  for (var i = 0; i < collection.length && tagged < cap; i++) {
    var item = collection[i];
    try {
      if (item.locked || item.hidden) continue;
      var note = item.note || "";
      if (note.indexOf("@mcp:id=") >= 0) continue;
      var id = assignItemIdV2(item, params.mode);
      if (id) { tagged++; assigned.push(id); }
    } catch (e) {}
  }
  writeResultFile(RESULT_PATH, internalOk({ tagged: tagged, assigned: assigned, cap: cap }, "auto_tag_ids"));
}
`;

export function register(server: McpServer): void {
  server.registerTool(
    'auto_tag_ids',
    {
      title: 'Auto Tag MCP IDs',
      description: 'Assign @mcp:id tags to untagged items (delta or converge mode).',
      inputSchema: {
        mode: z.enum(['off', 'delta', 'converge']).default('delta'),
        scope: z.enum(['activeLayer', 'document']).optional().default('activeLayer'),
        cap: z.number().optional().default(200),
      },
      annotations: TOOL_ANNOTATIONS.auto_tag_ids,
    },
    async (params) =>
      runAgentJsx(JSX_BODY, params, {
        libraries: ['polyfills', 'item_ref', 'mcp_id'],
        operation: 'auto_tag_ids',
        activate: true,
      }),
  );
}
