import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { rgbColorSchema, VECTOR_FIRST_TOOL_HINT } from '../drawing/shared-schemas.js';
import { runSocOp } from './soc-bridge.js';

export function register(server: McpServer): void {
  server.registerTool(
    'draw_text',
    {
      title: 'Draw Text',
      description: `${VECTOR_FIRST_TOOL_HINT} Creates text via text_create SOC op.`,
      inputSchema: {
        contents: z.string().min(1),
        x: z.number().optional(),
        y: z.number().optional(),
        font_size: z.number().optional(),
        font_name: z.string().optional(),
        id: z.string().optional(),
        layer: z.string().optional(),
        fill: rgbColorSchema.optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = { contents: params.contents };
      if (params.x !== undefined) op.x = params.x;
      if (params.y !== undefined) op.y = params.y;
      if (params.font_size !== undefined) op.fontSize = params.font_size;
      if (params.font_name) op.fontFamily = params.font_name;
      if (params.id) op.id = params.id;
      if (params.layer) op.layer = params.layer;
      if (params.fill) op.fill = params.fill;
      return runSocOp('text_create', op, { type: 'document' }, { operation: 'draw_text' });
    },
  );
}
