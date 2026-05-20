import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_READ_ANNOTATIONS } from '../agent/annotations.js';
import { GENERATED_CATALOG } from '../generated/registry.js';

export function register(server: McpServer): void {
  server.registerTool(
    'get_tool_schema',
    {
      title: 'Get Tool Schema',
      description: 'Return catalog metadata for one tool by name.',
      inputSchema: { tool_name: z.string().min(1) },
      annotations: AGENT_READ_ANNOTATIONS,
    },
    async ({ tool_name }) => {
      const entry = GENERATED_CATALOG.find((e) => e.name === tool_name);
      if (!entry) {
        return {
          content: [{ type: 'text', text: JSON.stringify({ error: 'not_found', tool_name }) }],
          isError: true,
        };
      }
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                ...entry,
                hint: 'Use MCP tools/list for live inputSchema when tool is registered in current tier.',
              },
              null,
              2,
            ),
          },
        ],
      };
    },
  );
}
