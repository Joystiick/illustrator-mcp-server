import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_READ_ANNOTATIONS } from '../agent/annotations.js';
import { getCatalogEntries, type ToolTier } from '../generated/registry.js';

export function register(server: McpServer): void {
  server.registerTool(
    'list_tools_catalog',
    {
      title: 'List Tools Catalog',
      description:
        'Paginated list of MCP tools from the generated catalog (respects ILLUSTRATOR_MCP_TOOL_TIER).',
      inputSchema: {
        tier: z.enum(['minimal', 'standard', 'full']).optional(),
        category: z.string().optional(),
        offset: z.number().int().min(0).default(0),
        limit: z.number().int().min(1).max(200).default(50),
      },
      annotations: AGENT_READ_ANNOTATIONS,
    },
    async ({ tier, category, offset, limit }) => {
      const envTier = (process.env.ILLUSTRATOR_MCP_TOOL_TIER ?? 'standard') as ToolTier;
      const effective = tier ?? envTier;
      let entries = [...getCatalogEntries(effective)];
      if (category) entries = entries.filter((e) => e.category === category);
      const total = entries.length;
      const page = entries.slice(offset, offset + limit);
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ tier: effective, total, offset, limit, tools: page }, null, 2),
          },
        ],
      };
    },
  );
}
