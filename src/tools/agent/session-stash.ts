import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const JSX_BODY = `
var params = readParamsFile(PARAMS_PATH);
var action = params.action;
var result;
if (action === "put") {
  stashPut(params.key, params.data, params.meta || {});
  result = { ok: true, key: params.key };
} else if (action === "get") {
  result = stashGet(params.key);
} else if (action === "list") {
  result = { keys: stashKeys(), info: stashInfo() };
} else if (action === "clear") {
  stashClear(params.key);
  result = { cleared: params.key || "all" };
} else {
  writeResultFile(RESULT_PATH, internalErr({ message: "Unknown action" }, "session_stash"));
}
if (result !== undefined) {
  writeResultFile(RESULT_PATH, internalOk(result, "session_stash"));
}
`;

export function register(server: McpServer): void {
  server.registerTool(
    'session_stash',
    {
      title: 'Session Stash',
      description: 'IR handoff stash between agent calls (put/get/list/clear).',
      inputSchema: {
        action: z.enum(['put', 'get', 'list', 'clear']),
        key: z.string().optional(),
        data: z.unknown().optional(),
        meta: z.record(z.string(), z.unknown()).optional(),
      },
      annotations: TOOL_ANNOTATIONS.session_stash,
    },
    async (params) =>
      runAgentJsx(JSX_BODY, params, {
        libraries: ['polyfills', 'session'],
        operation: 'session_stash',
        activate: false,
      }),
  );
}
