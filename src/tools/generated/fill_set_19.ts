import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from '../draw/soc-bridge.js';

const DEFAULT_PARAMS = {"r":127,"g":140,"b":141} as Record<string, unknown>;

const DESCRIPTION = 'Apply fill RGB(127, 140, 141) to selection targets. Vector-first; use get_drawing_guidance.';

export function register(server: McpServer): void {
  server.registerTool(
    'fill_set_19',
    {
      title: 'fill_set_19',
      description: DESCRIPTION,
      inputSchema: {
        params: z.record(z.string(), z.unknown()).optional().describe('SOC params merged with defaults'),
        targets: z.record(z.string(), z.unknown()).optional().describe('Declarative targets'),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ params, targets }) => {
      const merged = { ...DEFAULT_PARAMS, ...(params as Record<string, unknown>) };
      return runSocOp('style_set_fill', merged, targets, { operation: 'fill_set_19' });
    },
  );
}
