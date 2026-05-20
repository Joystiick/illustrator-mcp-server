import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { getCatalogTools, isStubTool } from '../../catalog/catalog-loader.js';
import { AGENT_READ_ANNOTATIONS } from '../agent/annotations.js';
import { drawingIntentSchema } from './shared-schemas.js';

const DRAW_BASE = 'illustrator://draw';

const INTENT_MAP: Record<
  z.infer<typeof drawingIntentSchema>,
  { tools: string[]; resources: string[]; anti_patterns: string[] }
> = {
  primitive: {
    tools: ['draw_rectangle', 'draw_ellipse', 'draw_line', 'draw_star', 'draw_polygon', 'draw_rounded_rect'],
    resources: [`${DRAW_BASE}/drawing-decision-tree`, `${DRAW_BASE}/vector-drawing-policy`],
    anti_patterns: ['AI image generation for simple shapes', 'Raw execute_task when draw_* exists'],
  },
  icon: {
    tools: ['list_shape_recipes', 'get_shape_recipe', 'build_from_recipe', 'draw_path', 'path_boolean'],
    resources: [`${DRAW_BASE}/shape-recipe-book`, `${DRAW_BASE}/shape-drawing-examples`],
    anti_patterns: ['Single raster export for multi-shape icons'],
  },
  layout: {
    tools: ['draw_shape_batch', 'group_shapes', 'order_shapes', 'modify_shapes', 'align_distribute'],
    resources: [`${DRAW_BASE}/drawing-decision-tree`],
    anti_patterns: ['Manual one-by-one placement without batch/recipe'],
  },
  photo: {
    tools: ['place_file', 'trace_selection', 'analyze_assets'],
    resources: [`${DRAW_BASE}/vector-drawing-policy`, `${DRAW_BASE}/path-drawing-guide`],
    anti_patterns: ['Tracing without checking resolution', 'AI upscaling instead of vector trace'],
  },
  trace: {
    tools: ['trace_selection', 'place_file', 'simplify_path'],
    resources: [`${DRAW_BASE}/path-drawing-guide`],
    anti_patterns: ['Keeping huge traced groups ungrouped'],
  },
  procedural: {
    tools: ['execute_script', 'execute_task', 'generate_field', 'create_curve'],
    resources: [`${DRAW_BASE}/path-drawing-guide`, 'illustrator://agent/soc-op-reference'],
    anti_patterns: ['draw_* for algorithmic fields needing generative libs'],
  },
};

export function register(server: McpServer): void {
  server.registerTool(
    'get_drawing_guidance',
    {
      title: 'Get Drawing Guidance',
      description:
        'Returns recommended draw tools, MCP resource URIs, and anti-patterns for vector-first workflows (no Illustrator round-trip).',
      inputSchema: {
        intent: drawingIntentSchema.optional().describe('Drawing intent; omit for general policy'),
      },
      annotations: AGENT_READ_ANNOTATIONS,
    },
    async (params) => {
      const intent = params.intent ?? 'primitive';
      const route = INTENT_MAP[intent];
      const stubCount = getCatalogTools().filter(isStubTool).length;
      const stubFamilies = ['text_set_', 'fill_set_', 'stroke_set_', 'transform_', 'path_op_', 'read_get_', 'export_preset_', 'effect_apply_'];
      const payload = {
        intent,
        recommended_tools: route.tools,
        resources: [
          ...route.resources,
          'illustrator://catalog/index',
          'illustrator://catalog/workflows',
        ],
        anti_patterns: route.anti_patterns,
        policy_uri: `${DRAW_BASE}/vector-drawing-policy`,
        catalog_discovery: {
          list_tools_catalog: 'Paginated catalog for current ILLUSTRATOR_MCP_TOOL_TIER',
          search_tools: 'Keyword search across catalog names and descriptions',
          suggest_next_tool: 'Ranked follow-ups after your last tool call',
          list_workflows: 'YAML workflow packs (e.g. logo_from_sketch)',
        },
        stub_warning:
          stubCount > 0
            ? `Catalog has ${stubCount} jsx placeholder tools (24×24 rects). Prefer draw_*, recipe_build_*, soc_*, or legacy tools — not ${stubFamilies.slice(0, 4).join(', ')}* stubs.`
            : null,
        hint: 'Prefer MCP draw tools over AI image generation. Use list_tools_catalog before loading hundreds of schemas.',
      };
      return { content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }] };
    },
  );
}
