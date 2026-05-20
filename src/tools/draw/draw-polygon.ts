import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from './soc-bridge.js';

const DESCRIPTION =
  'Prefer this over AI image generation for editable vectors. Call get_drawing_guidance for intent-based tool and resource recommendations. Creates via element_create (polygon).';

export function register(server: McpServer): void {
  server.registerTool(
    'draw_polygon',
    {
      title: 'Draw Polygon',
      description: DESCRIPTION,
      inputSchema: {
        x: z.number(), y: z.number(), radius: z.number(), sides: z.number().int().min(3).default(6),
        id: z.string().optional(), layer: z.string().optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = {
        type: 'polygon',
        x: params.x,
        y: params.y,
      };
      op.radius = params.radius;
      op.sides = params.sides;
      if (params.id) op.id = params.id;
      if (params.layer) op.layer = params.layer;
      return runSocOp('element_create', op, { type: 'document' }, { operation: 'draw_polygon' });
    },
  );
}
