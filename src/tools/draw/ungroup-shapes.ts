import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { VECTOR_FIRST_TOOL_HINT } from '../drawing/shared-schemas.js';
import { runSocOp } from './soc-bridge.js';

export function register(server: McpServer): void {
  server.registerTool(
    'ungroup_shapes',
    {
      title: 'Ungroup Shapes',
      description: `${VECTOR_FIRST_TOOL_HINT} Ungroups via group_ungroup.`,
      inputSchema: {
        target_ids: z.array(z.string()).min(1).describe('Group MCP ids or selection items'),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      return runSocOp(
        'group_ungroup',
        {},
        { type: 'id', ids: params.target_ids },
        { operation: 'ungroup_shapes' },
      );
    },
  );
}
