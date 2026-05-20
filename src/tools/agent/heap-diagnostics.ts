import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentTool } from './shared.js';

const jsxBody = `
writeResultFile(RESULT_PATH, internalOk(heapDiagnostics(), "heap_diagnostics"));
`;

const HEAP_INCLUDES = ['heap'];

export function register(server: McpServer): void {
  server.registerTool(
    'heap_diagnostics',
    {
      title: 'Heap Diagnostics',
      description:
        'Report MCP ID heap index state from heap.jsx: index size, document name, open transaction, rebuild completeness, and accumulated warnings.',
      inputSchema: {},
      annotations: TOOL_ANNOTATIONS.heap_diagnostics,
    },
    async () =>
      runAgentTool(jsxBody, {}, {
        libraries: HEAP_INCLUDES,
        operation: 'heap_diagnostics',
      }),
  );
}
