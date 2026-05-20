import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_READ_ANNOTATIONS } from '../agent/annotations.js';
import { listRecipeIds, loadRecipe, summarizeRecipe } from './recipe-expand.js';

export function register(server: McpServer): void {
  server.registerTool(
    'list_shape_recipes',
    {
      title: 'List Shape Recipes',
      description: 'Lists shape recipe ids, titles, and param keys from src/recipes/shapes/*.json.',
      inputSchema: z.object({}),
      annotations: AGENT_READ_ANNOTATIONS,
    },
    async () => {
      const recipes = listRecipeIds().map((id) => summarizeRecipe(loadRecipe(id)));
      return {
        content: [{ type: 'text', text: JSON.stringify({ recipes, count: recipes.length }, null, 2) }],
      };
    },
  );
}
