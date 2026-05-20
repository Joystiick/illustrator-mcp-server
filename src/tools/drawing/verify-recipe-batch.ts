import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_READ_ANNOTATIONS } from '../agent/annotations.js';
import { recipeIdSchema, recipeOverridesSchema } from './shared-schemas.js';
import { expandRecipe } from './recipe-expand.js';

export function register(server: McpServer): void {
  server.registerTool(
    'verify_recipe_batch',
    {
      title: 'Verify Recipe Batch',
      description: 'Expands recipe to ops JSON only (offline-safe; no Illustrator).',
      inputSchema: {
        recipe_id: recipeIdSchema,
        overrides: recipeOverridesSchema,
        layer: z.string().optional(),
      },
      annotations: AGENT_READ_ANNOTATIONS,
    },
    async (params) => {
      const { recipe, params: merged, ops } = expandRecipe(params.recipe_id, params.overrides, {
        layer: params.layer,
      });
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                ok: true,
                recipe_id: recipe.id,
                title: recipe.title,
                params: merged,
                op_count: ops.length,
                ops,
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
