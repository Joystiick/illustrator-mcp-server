import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { VECTOR_FIRST_TOOL_HINT } from '../drawing/shared-schemas.js';
import { runSocOp } from './soc-bridge.js';

export function register(server: McpServer): void {
  server.registerTool(
    'draw_polyline',
    {
      title: 'Draw Polyline',
      description: `${VECTOR_FIRST_TOOL_HINT} Creates via element_create (polyline).`,
      inputSchema: {
        points: z
          .array(z.tuple([z.number(), z.number()]))
          .min(2)
          .describe('[[x,y], ...] in document space'),
        closed: z.boolean().optional().default(false),
        id: z.string().optional(),
        layer: z.string().optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = {
        type: 'polyline',
        points: params.points,
        closed: params.closed,
      };
      if (params.id) op.id = params.id;
      if (params.layer) op.layer = params.layer;
      return runSocOp('element_create', op, { type: 'document' }, { operation: 'draw_polyline' });
    },
  );
}
