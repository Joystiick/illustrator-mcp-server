import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocBatch } from '../agent/shared.js';
import { drawBatchOptionsSchema, recipeIdSchema, recipeOverridesSchema, VECTOR_FIRST_TOOL_HINT } from './shared-schemas.js';
import { expandRecipe } from './recipe-expand.js';

export function register(server: McpServer): void {
  server.registerTool(
    'build_from_recipe',
    {
      title: 'Build From Recipe',
      description: `${VECTOR_FIRST_TOOL_HINT} Expands a shape recipe and runs execute_task batch in Illustrator.`,
      inputSchema: {
        recipe_id: recipeIdSchema,
        overrides: recipeOverridesSchema,
        layer: z.string().optional(),
        document: z.string().optional(),
        options: drawBatchOptionsSchema,
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const { recipe, params: merged, ops } = expandRecipe(params.recipe_id, params.overrides, {
        layer: params.layer,
        document: params.document,
      });
      const result = await runSocBatch(ops, { options: params.options }, 'build_from_recipe');
      const text = result.content[0];
      if (text?.type === 'text') {
        const envelope = JSON.parse(text.text) as Record<string, unknown>;
        envelope.recipe = { id: recipe.id, title: recipe.title, params: merged };
        return {
          content: [{ type: 'text', text: JSON.stringify(envelope, null, 2) }],
          isError: result.isError,
        };
      }
      return result;
    },
  );
}
