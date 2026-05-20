import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runAgentJsx } from '../agent/shared.js';
import { VECTOR_FIRST_TOOL_HINT } from './shared-schemas.js';

const SIMPLIFY_JSX = `
var tol = params.tolerance !== undefined ? params.tolerance : 50;
var result = simplifySelectedPaths(tol);
writeResultFile(RESULT_PATH, internalOk(result, "simplify_path"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'simplify_path',
    {
      title: 'Simplify Path',
      description: `${VECTOR_FIRST_TOOL_HINT} Simplifies selected paths via geometry helper.`,
      inputSchema: {
        tolerance: z.number().min(0).max(100).optional().describe('Simplify strength hint'),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      return runAgentJsx(SIMPLIFY_JSX, params, {
        libraries: ['polyfills', 'geometry'],
        operation: 'simplify_path',
        activate: true,
      });
    },
  );
}
