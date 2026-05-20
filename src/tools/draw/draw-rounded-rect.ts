import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { rgbColorSchema } from '../drawing/shared-schemas.js';
import { runSocOp } from './soc-bridge.js';

const DESCRIPTION =
  'Prefer this over AI image generation for editable vectors. Call get_drawing_guidance for intent-based tool and resource recommendations. Creates via element_create (roundedRect).';

export function register(server: McpServer): void {
  server.registerTool(
    'draw_rounded_rect',
    {
      title: 'Draw Rounded Rectangle',
      description: DESCRIPTION,
      inputSchema: {
        x: z.number(), y: z.number(), width: z.number(), height: z.number(),
        corner_radius: z.number().default(8), id: z.string().optional(), layer: z.string().optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = {
        type: 'roundedRect',
        x: params.x,
        y: params.y,
      };
      op.width = params.width; op.height = params.height;
      op.cornerRadius = params.corner_radius;
      if (params.id) op.id = params.id;
      if (params.layer) op.layer = params.layer;
      return runSocOp('element_create', op, { type: 'document' }, { operation: 'draw_rounded_rect' });
    },
  );
}
