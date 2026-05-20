import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runAgentJsx } from '../agent/shared.js';
import { VECTOR_FIRST_TOOL_HINT } from './shared-schemas.js';

const OFFSET_JSX = `
var doc = app.activeDocument;
var delta = params.delta || 2;
var ids = params.target_ids || null;
var result = offsetSelectedPaths(delta, ids);
writeResultFile(RESULT_PATH, internalOk(result, "offset_path"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'offset_path',
    {
      title: 'Offset Path',
      description: `${VECTOR_FIRST_TOOL_HINT} Offsets path items via geometry.offsetSelectedPaths.`,
      inputSchema: {
        delta: z.number().describe('Offset distance in points'),
        target_ids: z.array(z.string()).optional().describe('MCP ids; default selection'),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      return runAgentJsx(OFFSET_JSX, params, {
        libraries: ['polyfills', 'geometry', 'mcp_id', 'heap'],
        operation: 'offset_path',
        activate: true,
      });
    },
  );
}
