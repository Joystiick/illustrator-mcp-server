import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { VECTOR_FIRST_TOOL_HINT } from '../drawing/shared-schemas.js';
import { runSocOp } from './soc-bridge.js';

export function register(server: McpServer): void {
  server.registerTool(
    'modify_shapes',
    {
      title: 'Modify Shapes',
      description: `${VECTOR_FIRST_TOOL_HINT} Updates targets via element_modify.`,
      inputSchema: {
        target_ids: z.array(z.string()).min(1).describe('MCP @mcp:id values'),
        x: z.number().optional(),
        y: z.number().optional(),
        width: z.number().optional(),
        height: z.number().optional(),
        rotation: z.number().optional(),
        scale_x: z.number().optional(),
        scale_y: z.number().optional(),
        name: z.string().optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = {};
      if (params.x !== undefined) op.x = params.x;
      if (params.y !== undefined) op.y = params.y;
      if (params.width !== undefined) op.width = params.width;
      if (params.height !== undefined) op.height = params.height;
      if (params.rotation !== undefined) op.rotation = params.rotation;
      if (params.scale_x !== undefined) op.scaleX = params.scale_x;
      if (params.scale_y !== undefined) op.scaleY = params.scale_y;
      if (params.name) op.name = params.name;
      return runSocOp(
        'element_modify',
        op,
        { type: 'id', ids: params.target_ids },
        { operation: 'modify_shapes' },
      );
    },
  );
}
