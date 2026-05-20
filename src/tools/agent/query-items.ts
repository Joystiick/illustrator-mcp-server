import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { QUERY_INCLUDES } from '../../agent/library-loader.js';
import { coerceBoolean } from '../modify/shared.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const targetTypeSchema = z.enum(['selection', 'layer', 'query', 'all']);

const filtersSchema = z
  .object({
    locked: coerceBoolean.optional().describe('Exclude locked items'),
    hidden: coerceBoolean.optional().describe('Exclude hidden items'),
    guides: coerceBoolean.optional().describe('Exclude guide items'),
    clipped: coerceBoolean.optional().describe('Exclude items inside clipping masks'),
  })
  .optional();

const sortSchema = z
  .enum([
    'zOrder',
    'zOrderReverse',
    'reading',
    'column',
    'name',
    'positionX',
    'positionY',
    'area',
  ])
  .optional();

const QUERY_JSX = `
    var doc = app.activeDocument;
    var targetSpec = params.targets;
    if (typeof targetSpec === "string") {
      targetSpec = { type: targetSpec };
      if (targetSpec.type === "layer" && params.layer) {
        targetSpec.layer = params.layer;
        if (params.recursive) targetSpec.recursive = true;
      }
      if (targetSpec.type === "query") {
        if (params.layer) targetSpec.layer = params.layer;
        if (params.item_type) targetSpec.itemType = params.item_type;
        if (params.pattern) targetSpec.pattern = params.pattern;
        if (params.recursive) targetSpec.recursive = true;
      }
      if (targetSpec.type === "all" && params.recursive) {
        targetSpec.recursive = true;
      }
    }

    var items = collectTargets(doc, targetSpec);
    if (params.filters) {
      items = filterItems(items, params.filters);
    }
    if (params.sort) {
      items = sortItems(items, params.sort);
    }
    if (typeof params.limit === "number" && params.limit > 0 && items.length > params.limit) {
      items = items.slice(0, params.limit);
    }

    var out = [];
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      out.push({
        itemRef: describeItemV2(item, { includeIdentity: true, includeTags: true }),
        name: item.name || "(unnamed)",
        type: item.typename,
        bounds: {
          left: item.left,
          top: item.top,
          width: item.width,
          height: item.height
        }
      });
    }

    writeResultFile(RESULT_PATH, internalOk({
      count: out.length,
      targets: targetSpec,
      items: out
    }, "query_items"));
`;

function buildTargetSpec(
  targets: z.infer<typeof targetTypeSchema>,
  layer?: string,
  item_type?: string,
  pattern?: string,
  recursive?: boolean,
): Record<string, unknown> {
  const spec: Record<string, unknown> = { type: targets };
  if (targets === 'layer') {
    if (!layer) throw new Error('layer is required when targets is "layer"');
    spec.layer = layer;
    if (recursive) spec.recursive = true;
  }
  if (targets === 'query') {
    if (layer) spec.layer = layer;
    if (item_type) spec.itemType = item_type;
    if (pattern) spec.pattern = pattern;
    if (recursive) spec.recursive = true;
  }
  if (targets === 'all' && recursive) spec.recursive = true;
  return spec;
}

export function register(server: McpServer): void {
  server.registerTool(
    'query_items',
    {
      title: 'Query Items',
      description:
        'Declarative item query via collectTargets (selection, layer, pattern, or all) with filter/sort/limit',
      inputSchema: {
        targets: targetTypeSchema
          .optional()
          .default('selection')
          .describe('Target selector type'),
        layer: z.string().optional().describe('Layer name (required for targets=layer)'),
        item_type: z.string().optional().describe('typename filter for targets=query'),
        pattern: z.string().optional().describe('Name wildcard for targets=query'),
        recursive: coerceBoolean.optional().describe('Include nested group items'),
        filters: filtersSchema,
        sort: sortSchema,
        limit: z.number().int().positive().optional().describe('Maximum items returned'),
        targets_object: z
          .record(z.string(), z.unknown())
          .optional()
          .describe('Full SOC target object (overrides targets/layer/pattern shortcuts)'),
      },
      annotations: TOOL_ANNOTATIONS.query_items,
    },
    async (params) => {
      const targetSpec =
        params.targets_object ??
        buildTargetSpec(
          params.targets ?? 'selection',
          params.layer,
          params.item_type,
          params.pattern,
          params.recursive,
        );
      return runAgentJsx(QUERY_JSX, { ...params, targets: targetSpec }, {
        libraries: [...QUERY_INCLUDES],
        operation: 'query_items',
        activate: true,
      });
    },
  );
}
