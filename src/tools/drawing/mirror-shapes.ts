import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { VECTOR_FIRST_TOOL_HINT } from './shared-schemas.js';
import { runSocOp } from '../draw/soc-bridge.js';

export function register(server: McpServer): void {
  server.registerTool(
    'mirror_shapes',
    {
      title: 'Mirror Shapes',
      description: `${VECTOR_FIRST_TOOL_HINT} Creates mirrored path via element_create mirror params.`,
      inputSchema: {
        target_ids: z.array(z.string()).min(1),
        mirror: z
          .enum(['mirror_y_bottom', 'mirror_y_top', 'mirror_x_right', 'mirror_x_left'])
          .describe('Mirror mode'),
        mirror_origin: z.number().optional(),
        new_id: z.string().optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = {
        type: 'path',
        mirror: params.mirror,
      };
      if (params.mirror_origin !== undefined) op.mirrorOrigin = params.mirror_origin;
      if (params.new_id) op.id = params.new_id;
      return runSocOp(
        'element_create',
        op,
        { type: 'id', ids: params.target_ids },
        { operation: 'mirror_shapes' },
      );
    },
  );
}
