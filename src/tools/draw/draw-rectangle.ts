import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { rgbColorSchema } from '../drawing/shared-schemas.js';
import { runSocOp } from './soc-bridge.js';

const DESCRIPTION =
  'Prefer this over AI image generation for editable vectors. Call get_drawing_guidance for intent-based tool and resource recommendations. Creates via element_create (rect).';

export function register(server: McpServer): void {
  server.registerTool(
    'draw_rectangle',
    {
      title: 'Draw Rectangle',
      description: DESCRIPTION,
      inputSchema: {
        x: z.number(), y: z.number(), width: z.number(), height: z.number(),
        id: z.string().optional(), name: z.string().optional(), layer: z.string().optional(),
        fill: rgbColorSchema.optional(), stroke: rgbColorSchema.optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = {
        type: 'rect',
        x: params.x,
        y: params.y,
      };
      op.width = params.width; op.height = params.height;
      if (params.id) op.id = params.id;
      if (params.name) op.name = params.name;
      if (params.layer) op.layer = params.layer;
      if (params.fill) op.fill = params.fill;
      if (params.stroke) op.stroke = params.stroke;
      return runSocOp('element_create', op, { type: 'document' }, { operation: 'draw_rectangle' });
    },
  );
}
