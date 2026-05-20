import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { VECTOR_FIRST_TOOL_HINT } from '../drawing/shared-schemas.js';
import { runSocOp } from './soc-bridge.js';

export function register(server: McpServer): void {
  server.registerTool(
    'group_shapes',
    {
      title: 'Group Shapes',
      description: `${VECTOR_FIRST_TOOL_HINT} Groups targets via group_create.`,
      inputSchema: {
        target_ids: z.array(z.string()).min(1),
        name: z.string().optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = {};
      if (params.name) op.name = params.name;
      return runSocOp(
        'group_create',
        op,
        { type: 'id', ids: params.target_ids },
        { operation: 'group_shapes' },
      );
    },
  );
}
