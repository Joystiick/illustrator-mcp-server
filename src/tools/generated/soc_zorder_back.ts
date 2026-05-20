import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from '../draw/soc-bridge.js';

const DESCRIPTION = 'SOC operation zorder_back. Use get_drawing_guidance for workflow.';

export function register(server: McpServer): void {
  server.registerTool(
    'soc_zorder_back',
    {
      title: 'soc_zorder_back',
      description: DESCRIPTION,
      inputSchema: {
        params: z.record(z.string(), z.unknown()).optional().describe('SOC params merged with defaults'),
        targets: z.record(z.string(), z.unknown()).optional().describe('Declarative targets'),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ params, targets }) => {
      return runSocOp('zorder_back', params as Record<string, unknown>, targets, { operation: 'soc_zorder_back' });
    },
  );
}
