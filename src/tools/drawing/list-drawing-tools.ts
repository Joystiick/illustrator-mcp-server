import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_READ_ANNOTATIONS } from '../agent/annotations.js';

const CATALOG = {
  primitives: [
    'draw_rectangle',
    'draw_ellipse',
    'draw_line',
    'draw_star',
    'draw_polygon',
    'draw_rounded_rect',
    'draw_polyline',
    'draw_path',
    'draw_text',
    'draw_shape_batch',
  ],
  layout: ['modify_shapes', 'group_shapes', 'ungroup_shapes', 'order_shapes'],
  recipes: ['list_shape_recipes', 'get_shape_recipe', 'build_from_recipe', 'verify_recipe_batch'],
  path_style: [
    'trace_selection',
    'clone_style_from',
    'measure_shapes',
    'offset_path',
    'simplify_path',
    'mirror_shapes',
  ],
  atomic: ['create_star', 'create_polygon', 'create_rounded_rectangle'],
  guidance: ['get_drawing_guidance', 'list_drawing_tools'],
  related_agent: ['execute_task', 'path_import_svg', 'path_boolean', 'place_file', 'align_distribute'],
} as const;

export function register(server: McpServer): void {
  server.registerTool(
    'list_drawing_tools',
    {
      title: 'List Drawing Tools',
      description: 'Catalog of vector-first draw, recipe, path, and atomic tools.',
      inputSchema: z.object({}),
      annotations: AGENT_READ_ANNOTATIONS,
    },
    async () => {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                categories: CATALOG,
                resource_namespace: 'illustrator://draw/',
                total: Object.values(CATALOG).flat().length,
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
