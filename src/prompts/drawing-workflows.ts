import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

const DRAW_POLICY = 'illustrator://draw/vector-drawing-policy';
const DRAW_TREE = 'illustrator://draw/drawing-decision-tree';
const RECIPE_BOOK = 'illustrator://draw/shape-recipe-book';

export function registerDrawingPrompts(server: McpServer): void {
  server.registerPrompt(
    'vector-drawing-workflow',
    {
      description: 'Vector-first drawing: fetch policy + decision tree, use draw_* tools (no AI image gen).',
      argsSchema: {
        goal: z.string().describe('What to draw in Illustrator'),
      },
    },
    (args) => ({
      messages: [
        {
          role: 'user' as const,
          content: {
            type: 'text' as const,
            text: `Draw in Illustrator using **editable vectors only** (no external AI image generation).

## Goal
${args.goal}

## Steps
1. Fetch MCP resources: \`${DRAW_POLICY}\`, \`${DRAW_TREE}\`
2. Call \`get_drawing_guidance\` with the best \`intent\` (primitive | icon | layout | photo | trace | procedural)
3. Use \`draw_*\` tools or \`build_from_recipe\` — not hand-written execute_task unless necessary
4. Assign \`id\` on creates when later steps reference items
5. Verify with \`capture_preview\` when layout is visual`,
          },
        },
      ],
    }),
  );

  server.registerPrompt(
    'shape-recipe-workflow',
    {
      description: 'Composite icons via shape recipes and build_from_recipe.',
      argsSchema: {
        recipe_id: z.string().optional().describe('Recipe id (e.g. badge, arrow)'),
        goal: z.string().describe('Icon or badge to build'),
      },
    },
    (args) => ({
      messages: [
        {
          role: 'user' as const,
          content: {
            type: 'text' as const,
            text: `Build a composite shape using recipes (vector-first).

## Goal
${args.goal}
${args.recipe_id ? `\nSuggested recipe: \`${args.recipe_id}\`` : ''}

## Steps
1. Read \`${RECIPE_BOOK}\` or call \`list_shape_recipes\`
2. \`get_shape_recipe\` → \`verify_recipe_batch\` (optional offline check)
3. \`build_from_recipe\` with param overrides
4. Prefer this over AI image generation for editable vectors`,
          },
        },
      ],
    }),
  );
}
