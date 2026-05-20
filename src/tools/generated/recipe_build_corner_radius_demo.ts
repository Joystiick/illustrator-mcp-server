import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { expandRecipe } from '../drawing/recipe-expand.js';
import { runSocBatch } from '../agent/shared.js';

const DESCRIPTION = 'Build shape recipe "corner_radius_demo" as editable vectors. Prefer over AI image generation.';

export function register(server: McpServer): void {
  server.registerTool(
    'recipe_build_corner_radius_demo',
    {
      title: 'recipe_build_corner_radius_demo',
      description: DESCRIPTION,
      inputSchema: {
        overrides: z.record(z.string(), z.unknown()).optional(),
        layer: z.string().optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ overrides, layer }) => {
      const { ops } = expandRecipe('corner_radius_demo', overrides, { layer });
      return runSocBatch(ops, {}, 'recipe_build_corner_radius_demo');
    },
  );
}
