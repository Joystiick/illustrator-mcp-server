import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const JSX_BODY = `
var params = readParamsFile(PARAMS_PATH);
var action = params.action;
var doc = app.activeDocument;
var result;
if (action === "save") {
  result = checkpointSave(params.name, doc);
} else if (action === "restore") {
  result = checkpointRestore(params.name, doc, params.options || {});
} else if (action === "list") {
  result = checkpointList(doc);
} else if (action === "delete") {
  result = checkpointDelete(params.name, doc);
} else {
  writeResultFile(RESULT_PATH, internalErr({ message: "Unknown action: " + action }, "history_checkpoints"));
}
if (result !== undefined) {
  writeResultFile(RESULT_PATH, internalOk(result, "history_checkpoints"));
}
`;

export function register(server: McpServer): void {
  server.registerTool(
    'history_checkpoints',
    {
      title: 'History Checkpoints',
      description: 'Save, restore, list, or delete document checkpoints via checkpoint.jsx.',
      inputSchema: {
        action: z.enum(['save', 'restore', 'list', 'delete']),
        name: z.string().optional().describe('Checkpoint name (save/restore/delete)'),
        options: z.record(z.string(), z.unknown()).optional(),
      },
      annotations: TOOL_ANNOTATIONS.history_checkpoints,
    },
    async (params) =>
      runAgentJsx(JSX_BODY, params, {
        libraries: ['polyfills', 'snapshot', 'mcp_id', 'checkpoint'],
        operation: 'history_checkpoints',
        activate: true,
      }),
  );
}
