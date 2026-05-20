import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_READ_ANNOTATIONS } from '../agent/annotations.js';
import { getCatalogEntries, type ToolTier } from '../generated/registry.js';

export function register(server: McpServer): void {
  server.registerTool(
    'search_tools',
    {
      title: 'Search Tools',
      description: 'Search generated tool catalog by keyword (name, category, description).',
      inputSchema: {
        query: z.string().min(1),
        tier: z.enum(['minimal', 'standard', 'full']).optional(),
        limit: z.number().int().min(1).max(100).default(30),
      },
      annotations: AGENT_READ_ANNOTATIONS,
    },
    async ({ query, tier, limit }) => {
      const envTier = (process.env.ILLUSTRATOR_MCP_TOOL_TIER ?? 'standard') as ToolTier;
      const effective = tier ?? envTier;
      const q = query.toLowerCase();
      const matches = getCatalogEntries(effective).filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          (e.description && e.description.toLowerCase().includes(q)),
      );
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ query, count: matches.length, tools: matches.slice(0, limit) }, null, 2),
          },
        ],
      };
    },
  );
}
