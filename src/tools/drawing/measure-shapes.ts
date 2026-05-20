import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_READ_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from '../draw/soc-bridge.js';

export function register(server: McpServer): void {
  server.registerTool(
    'measure_shapes',
    {
      title: 'Measure Shapes',
      description: 'Returns geometric bounds of targets via measure_bounds (read-only).',
      inputSchema: {
        target_ids: z.array(z.string()).min(1),
      },
      annotations: AGENT_READ_ANNOTATIONS,
    },
    async (params) => {
      return runSocOp(
        'measure_bounds',
        {},
        { type: 'id', ids: params.target_ids },
        { operation: 'measure_shapes' },
      );
    },
  );
}
