import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from '../draw/soc-bridge.js';

const DEFAULT_PARAMS = {"mode":"bottom"} as Record<string, unknown>;

const DESCRIPTION = 'SOC align_vertical with preset {"mode":"bottom"}. Prefer vectors over AI image generation.';

export function register(server: McpServer): void {
  server.registerTool(
    'soc_align_vertical_bottom',
    {
      title: 'soc_align_vertical_bottom',
      description: DESCRIPTION,
      inputSchema: {
        params: z.record(z.string(), z.unknown()).optional().describe('SOC params merged with defaults'),
        targets: z.record(z.string(), z.unknown()).optional().describe('Declarative targets'),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ params, targets }) => {
      const merged = { ...DEFAULT_PARAMS, ...(params as Record<string, unknown>) };
      return runSocOp('align_vertical', merged, targets, { operation: 'soc_align_vertical_bottom' });
    },
  );
}
