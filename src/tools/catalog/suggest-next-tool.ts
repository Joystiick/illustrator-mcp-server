import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_READ_ANNOTATIONS } from '../agent/annotations.js';
import {
  getCatalogTools,
  inferManifestCategory,
  isStubTool,
  type CatalogToolEntry,
} from '../../catalog/catalog-loader.js';
import { GENERATED_CATALOG } from '../generated/registry.js';

const FOLLOW_UPS: Record<string, string[]> = {
  get_drawing_guidance: ['list_tools_catalog', 'list_shape_recipes', 'draw_rectangle'],
  list_tools_catalog: ['search_tools', 'get_tool_schema', 'suggest_next_tool'],
  search_tools: ['get_tool_schema', 'list_tools_catalog'],
  place_file: ['trace_selection', 'simplify_path', 'path_boolean'],
  trace_selection: ['simplify_path', 'path_boolean', 'style_set_fill'],
  build_from_recipe: ['verify_recipe_batch', 'capture_preview'],
  execute_task: ['capture_preview', 'assert_layout'],
  execute_script: ['list_libraries', 'capture_preview'],
  list_workflows: ['get_workflow', 'logo_from_sketch'],
};

const INTENT_TOOLS: Record<string, string[]> = {
  logo: ['place_file', 'trace_selection', 'path_boolean', 'recipe_build_logo_circle'],
  icon: ['list_shape_recipes', 'build_from_recipe', 'draw_star', 'path_boolean'],
  ui: ['recipe_build_button_primary', 'recipe_build_card_ui', 'draw_shape_batch'],
  print: ['preflight_check', 'export_pdf', 'recipe_build_print_label_rect'],
};

function scoreEntry(entry: CatalogToolEntry, lastTool: string, intent?: string): number {
  let score = 0;
  if (FOLLOW_UPS[lastTool]?.includes(entry.name)) score += 10;
  if (intent && INTENT_TOOLS[intent]?.includes(entry.name)) score += 8;
  if (entry.impl === 'soc' || entry.impl === 'recipe') score += 3;
  if (isStubTool(entry)) score -= 5;
  if (entry.name.startsWith('soc_') && lastTool === 'execute_task') score += 2;
  return score;
}

export function register(server: McpServer): void {
  server.registerTool(
    'suggest_next_tool',
    {
      title: 'Suggest Next Tool',
      description:
        'Rank catalog tool ids and MCP resource URIs to call after a given tool or design intent.',
      inputSchema: {
        last_tool: z.string().min(1).describe('Last MCP tool you called'),
        intent: z
          .enum(['logo', 'icon', 'ui', 'print'])
          .optional()
          .describe('Optional high-level design intent'),
        limit: z.number().int().min(1).max(30).default(12),
      },
      annotations: AGENT_READ_ANNOTATIONS,
    },
    async ({ last_tool, intent, limit }) => {
      const catalog = getCatalogTools();
      const ranked = catalog
        .map((entry) => ({ entry, score: scoreEntry(entry, last_tool, intent) }))
        .filter((r) => r.score > 0 || r.entry.name !== last_tool)
        .sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name))
        .slice(0, limit);

      const resources = [
        'illustrator://catalog/index',
        'illustrator://catalog/workflows',
        'illustrator://draw/vector-drawing-policy',
        'illustrator://draw/shape-recipe-book',
      ];
      if (intent === 'logo' || last_tool === 'place_file' || last_tool === 'trace_selection') {
        resources.unshift('illustrator://draw/path-drawing-guide');
      }

      const stubWarning = catalog.filter(isStubTool).length;

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                last_tool,
                intent: intent ?? null,
                catalog_size: GENERATED_CATALOG.length,
                stub_tools_in_catalog: stubWarning,
                resources,
                suggestions: ranked.map((r) => ({
                  name: r.entry.name,
                  id: r.entry.id,
                  category: inferManifestCategory(r.entry),
                  impl: r.entry.impl,
                  status: isStubTool(r.entry) ? 'stub' : (r.entry.status ?? 'stable'),
                  score: r.score,
                  description: r.entry.description,
                })),
                hint: 'Browse with list_tools_catalog; avoid jsx stub tools for real text/style work.',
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
