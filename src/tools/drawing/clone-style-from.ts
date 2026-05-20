import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { VECTOR_FIRST_TOOL_HINT } from './shared-schemas.js';
import { runSocOp } from '../draw/soc-bridge.js';

export function register(server: McpServer): void {
  server.registerTool(
    'clone_style_from',
    {
      title: 'Clone Style From',
      description: `${VECTOR_FIRST_TOOL_HINT} Copies style from source MCP id to targets (style_clone).`,
      inputSchema: {
        from_id: z.string().describe('Source @mcp:id'),
        target_ids: z.array(z.string()).min(1),
        properties: z.array(z.string()).optional().describe('Subset: fill, stroke, opacity, text'),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = { from: params.from_id };
      if (params.properties) op.properties = params.properties;
      return runSocOp(
        'style_clone',
        op,
        { type: 'id', ids: params.target_ids },
        { operation: 'clone_style_from' },
      );
    },
  );
}
