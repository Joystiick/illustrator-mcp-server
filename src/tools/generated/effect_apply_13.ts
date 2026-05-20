import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from '../draw/soc-bridge.js';

const DESCRIPTION = '[STUB] Effect preset 13 — will map to style_set_opacity (40%) when appearance APIs ship. Vector-first; use get_drawing_guidance.';

export function register(server: McpServer): void {
  server.registerTool(
    'effect_apply_13',
    {
      title: 'effect_apply_13',
      description: DESCRIPTION,
      inputSchema: {
        params: z.record(z.string(), z.unknown()).optional().describe('Merged into element_create'),
        targets: z.record(z.string(), z.unknown()).optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ params, targets }) => {
      const opParams = { type: 'rect', x: 0, y: 0, width: 24, height: 24, ...(params ?? {}) };
      return runSocOp('element_create', opParams, targets ?? { type: 'document' }, { operation: 'effect_apply_13' });
    },
  );
}
