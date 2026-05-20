import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from '../draw/soc-bridge.js';

const DEFAULT_PARAMS = {"fontSize":12,"fontName":"TimesNewRomanPSMT","r":15,"g":131,"b":235} as Record<string, unknown>;

const DESCRIPTION = 'Set text style preset 27: 12pt TimesNewRomanPSMT, RGB(15,131,235). Vector-first; use get_drawing_guidance.';

export function register(server: McpServer): void {
  server.registerTool(
    'text_set_27',
    {
      title: 'text_set_27',
      description: DESCRIPTION,
      inputSchema: {
        params: z.record(z.string(), z.unknown()).optional().describe('SOC params merged with defaults'),
        targets: z.record(z.string(), z.unknown()).optional().describe('Declarative targets'),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ params, targets }) => {
      const merged = { ...DEFAULT_PARAMS, ...(params as Record<string, unknown>) };
      return runSocOp('text_set_style', merged, targets, { operation: 'text_set_27' });
    },
  );
}
