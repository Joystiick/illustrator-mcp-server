import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from './soc-bridge.js';

const DESCRIPTION =
  'Prefer this over AI image generation for editable vectors. Call get_drawing_guidance for intent-based tool and resource recommendations. Creates via element_create (line).';

export function register(server: McpServer): void {
  server.registerTool(
    'draw_line',
    {
      title: 'Draw Line',
      description: DESCRIPTION,
      inputSchema: {
        x: z.number(), y: z.number(), x2: z.number(), y2: z.number(),
        id: z.string().optional(), layer: z.string().optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = {
        type: 'line',
        x: params.x,
        y: params.y,
      };
      
      op.x2 = params.x2; op.y2 = params.y2;
      if (params.id) op.id = params.id;
      if (params.layer) op.layer = params.layer;
      return runSocOp('element_create', op, { type: 'document' }, { operation: 'draw_line' });
    },
  );
}
