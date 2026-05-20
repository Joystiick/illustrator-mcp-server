import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { expandRecipe } from '../drawing/recipe-expand.js';
import { runSocBatch } from '../agent/shared.js';

const DESCRIPTION = 'Build shape recipe "pentagon" as editable vectors. Prefer over AI image generation.';

export function register(server: McpServer): void {
  server.registerTool(
    'recipe_build_pentagon',
    {
      title: 'recipe_build_pentagon',
      description: DESCRIPTION,
      inputSchema: {
        overrides: z.record(z.string(), z.unknown()).optional(),
        layer: z.string().optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ overrides, layer }) => {
      const { ops } = expandRecipe('pentagon', overrides, { layer });
      return runSocBatch(ops, {}, 'recipe_build_pentagon');
    },
  );
}
