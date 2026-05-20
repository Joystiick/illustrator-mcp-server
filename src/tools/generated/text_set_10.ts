import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from '../draw/soc-bridge.js';

const DEFAULT_PARAMS = {"fontSize":26,"fontName":"Helvetica","r":69,"g":254,"b":58} as Record<string, unknown>;

const DESCRIPTION = 'Set text style preset 10: 26pt Helvetica, RGB(69,254,58). Vector-first; use get_drawing_guidance.';

export function register(server: McpServer): void {
  server.registerTool(
    'text_set_10',
    {
      title: 'text_set_10',
      description: DESCRIPTION,
      inputSchema: {
        params: z.record(z.string(), z.unknown()).optional().describe('SOC params merged with defaults'),
        targets: z.record(z.string(), z.unknown()).optional().describe('Declarative targets'),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ params, targets }) => {
      const merged = { ...DEFAULT_PARAMS, ...(params as Record<string, unknown>) };
      return runSocOp('text_set_style', merged, targets, { operation: 'text_set_10' });
    },
  );
}
