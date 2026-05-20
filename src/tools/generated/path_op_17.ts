import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from '../draw/soc-bridge.js';

const DESCRIPTION = '[STUB] Path operation preset 17 — not yet implemented. Vector-first; use get_drawing_guidance.';

export function register(server: McpServer): void {
  server.registerTool(
    'path_op_17',
    {
      title: 'path_op_17',
      description: DESCRIPTION,
      inputSchema: {
        params: z.record(z.string(), z.unknown()).optional().describe('Merged into element_create'),
        targets: z.record(z.string(), z.unknown()).optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ params, targets }) => {
      const opParams = { type: 'rect', x: 0, y: 0, width: 24, height: 24, ...(params ?? {}) };
      return runSocOp('element_create', opParams, targets ?? { type: 'document' }, { operation: 'path_op_17' });
    },
  );
}
