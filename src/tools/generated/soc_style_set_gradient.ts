import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from '../draw/soc-bridge.js';

const DESCRIPTION = 'SOC operation style_set_gradient. Use get_drawing_guidance for workflow.';

export function register(server: McpServer): void {
  server.registerTool(
    'soc_style_set_gradient',
    {
      title: 'soc_style_set_gradient',
      description: DESCRIPTION,
      inputSchema: {
        params: z.record(z.string(), z.unknown()).optional().describe('SOC params merged with defaults'),
        targets: z.record(z.string(), z.unknown()).optional().describe('Declarative targets'),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ params, targets }) => {
      return runSocOp('style_set_gradient', params as Record<string, unknown>, targets, { operation: 'soc_style_set_gradient' });
    },
  );
}
