import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { SPATIAL_QUERY_INCLUDES } from '../../agent/library-loader.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const rectSchema = z.object({
  x: z.number().describe('Left edge (user coordinates, Y-down from artboard top-left)'),
  y: z.number().describe('Top edge (user coordinates)'),
  width: z.number().describe('Rectangle width in points'),
  height: z.number().describe('Rectangle height in points'),
});

const nearToSchema = z.object({
  id: z.string().describe('Reference item MCP id (@mcp:id)'),
  radius: z.number().describe('Search radius in points (center-to-center)'),
});

const spatialQuerySchema = z
  .object({
    within: rectSchema
      .optional()
      .describe('Items whose center lies inside this rectangle'),
    outside: rectSchema
      .optional()
      .describe('Items whose center lies outside this rectangle'),
    nearTo: nearToSchema
      .optional()
      .describe('Items whose center is within radius of the reference item'),
    layer: z.string().optional().describe('Limit scan to a single layer name'),
    coord: z
      .enum(['user', 'ai'])
      .optional()
      .describe(
        "Coordinate system for rects: 'user' (Y-down, artboard top-left) or 'ai' (ExtendScript native)",
      ),
  })
  .refine((v) => v.within != null || v.nearTo != null || v.outside != null, {
    message: 'At least one of within, nearTo, or outside is required',
  });

/**
 * spatial_query — geometric region item discovery (SOC spatial targets)
 *
 * Predicates combine as OR (union). Uses collectTargets({ type: "spatial", ... }).
 */
const SPATIAL_QUERY_JSX = `
    var doc = app.activeDocument;
    if (!doc) {
      writeResultFile(RESULT_PATH, internalErr({ message: "No document open" }, "spatial_query"));
    } else {
      var target = { type: "spatial" };
      if (params.within) target.within = params.within;
      if (params.outside) target.outside = params.outside;
      if (params.nearTo) target.nearTo = params.nearTo;
      if (params.layer) target.layer = params.layer;
      if (params.coord) target.coord = params.coord;

      try {
        var items = collectTargets(doc, target);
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
          targets: target,
          items: out
        }, "spatial_query"));
      } catch (e) {
        if (e.code) {
          writeResultFile(RESULT_PATH, makeError(e.code, e.message, e.stage || "collect", null, e.meta));
        } else {
          writeResultFile(RESULT_PATH, internalErr(e, "spatial_query"));
        }
      }
    }
`;

export function register(server: McpServer): void {
  server.registerTool(
    'spatial_query',
    {
      title: 'Spatial Query',
      description:
        'Find items by geometric region using within, nearTo, and/or outside predicates (OR union). ' +
        'Uses item center points. Returns stable itemRef entries with bounds. ' +
        'Errors: SP01 missing predicate, SP02 invalid rect, SP03 nearTo reference not found.',
      inputSchema: {
        within: rectSchema.optional(),
        outside: rectSchema.optional(),
        nearTo: nearToSchema.optional(),
        layer: z.string().optional(),
        coord: z.enum(['user', 'ai']).optional(),
      },
      annotations: TOOL_ANNOTATIONS.spatial_query,
    },
    async (params) => {
      const parsed = spatialQuerySchema.parse(params);
      return runAgentJsx(SPATIAL_QUERY_JSX, parsed, {
        libraries: [...SPATIAL_QUERY_INCLUDES],
        operation: 'spatial_query',
        diagnostics: {
          predicates: {
            within: parsed.within != null,
            outside: parsed.outside != null,
            nearTo: parsed.nearTo != null,
            layer: parsed.layer,
          },
        },
      });
    },
  );
}
