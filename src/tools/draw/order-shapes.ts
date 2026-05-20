import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { VECTOR_FIRST_TOOL_HINT } from '../drawing/shared-schemas.js';
import { runSocOp } from './soc-bridge.js';

const ORDER_OPS = {
  front: 'zorder_front',
  back: 'zorder_back',
  forward: 'zorder_forward',
  backward: 'zorder_backward',
} as const;

export function register(server: McpServer): void {
  server.registerTool(
    'order_shapes',
    {
      title: 'Order Shapes',
      description: `${VECTOR_FIRST_TOOL_HINT} Changes z-order (front/back/forward/backward).`,
      inputSchema: {
        action: z.enum(['front', 'back', 'forward', 'backward']),
        target_ids: z.array(z.string()).min(1),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const task = ORDER_OPS[params.action];
      return runSocOp(task, {}, { type: 'id', ids: params.target_ids }, { operation: 'order_shapes' });
    },
  );
}
