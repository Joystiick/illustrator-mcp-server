import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from './soc-bridge.js';

const DESCRIPTION =
  'Prefer this over AI image generation for editable vectors. Call get_drawing_guidance for intent-based tool and resource recommendations. Creates via element_create (star).';

export function register(server: McpServer): void {
  server.registerTool(
    'draw_star',
    {
      title: 'Draw Star',
      description: DESCRIPTION,
      inputSchema: {
        x: z.number(), y: z.number(), outer_radius: z.number(), inner_radius: z.number(),
        points: z.number().int().min(3).default(5), id: z.string().optional(), layer: z.string().optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = {
        type: 'star',
        x: params.x,
        y: params.y,
      };
      op.outerRadius = params.outer_radius;
      op.innerRadius = params.inner_radius;
      op.numPoints = params.points;
      if (params.id) op.id = params.id;
      if (params.layer) op.layer = params.layer;
      return runSocOp('element_create', op, { type: 'document' }, { operation: 'draw_star' });
    },
  );
}
