import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { AGENT_READ_ANNOTATIONS } from '../agent/annotations.js';
import { recipeIdSchema } from './shared-schemas.js';
import { loadRecipe } from './recipe-expand.js';

export function register(server: McpServer): void {
  server.registerTool(
    'get_shape_recipe',
    {
      title: 'Get Shape Recipe',
      description: 'Returns full recipe JSON and summary (read-only; does not draw).',
      inputSchema: {
        recipe_id: recipeIdSchema,
      },
      annotations: AGENT_READ_ANNOTATIONS,
    },
    async (params) => {
      const recipe = loadRecipe(params.recipe_id);
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                id: recipe.id,
                title: recipe.title,
                description: recipe.description,
                params: recipe.params ?? {},
                ops: recipe.ops,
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
