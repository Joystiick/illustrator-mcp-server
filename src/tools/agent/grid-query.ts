import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const JSX_BODY = `
var params = readParamsFile(PARAMS_PATH);
var cols = params.cols || 4;
var rows = params.rows || 4;
var grid = artboardGrid(cols, rows);
var cell = params.cell;
var items = itemsInCell(cell, cols, rows, params.options || {});
writeResultFile(RESULT_PATH, internalOk({ grid: grid, cell: cell, items: items }, "grid_query"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'grid_query',
    {
      title: 'Grid Query',
      description: 'Spatial cell targeting (A1, B2) via grid_helper.jsx artboardGrid + itemsInCell.',
      inputSchema: {
        cols: z.number().optional().default(4),
        rows: z.number().optional().default(4),
        cell: z.string().describe('Cell label e.g. A1, B2'),
        options: z.record(z.string(), z.unknown()).optional(),
      },
      annotations: TOOL_ANNOTATIONS.grid_query,
    },
    async (params) =>
      runAgentJsx(JSX_BODY, params, {
        libraries: ['polyfills', 'grid_helper', 'mcp_id', 'targets'],
        operation: 'grid_query',
        activate: false,
      }),
  );
}
