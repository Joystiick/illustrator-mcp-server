import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { coordinateSystemSchema } from '../session.js';
import { executeToolJsx } from '../tool-executor.js';
import { colorSchema, strokeSchema, COLOR_HELPERS_JSX, WRITE_ANNOTATIONS } from './shared.js';

const jsxCode = `
var preflight = preflightChecks();
if (preflight) {
  writeResultFile(RESULT_PATH, preflight);
} else {
  try {
    var params = readParamsFile(PARAMS_PATH);
    var doc = app.activeDocument;
    var coordSystem = params.coordinate_system || "artboard-web";
    ${COLOR_HELPERS_JSX}
    var abRect = (coordSystem === "artboard-web") ? getActiveArtboardRect() : null;
    var pos = webToAiPoint(params.x, params.y, coordSystem, abRect);
    var left = pos[0];
    var top = pos[1];
    var targetLayer = resolveTargetLayer(doc, params.layer_name);
    var star = targetLayer.pathItems.star(top, left, params.outer_radius, params.inner_radius, params.points || 5);
    applyOptionalFill(star, params.fill);
    applyStroke(star, params.stroke, star.stroked);
    if (params.name) star.name = params.name;
    var uuid = ensureUUID(star);
    writeResultFile(RESULT_PATH, { uuid: uuid, coordinateSystem: coordSystem, verified: verifyItem(star, coordSystem, abRect) });
  } catch (e) {
    writeResultFile(RESULT_PATH, { error: true, message: "Failed to create star: " + e.message, line: e.line });
  }
}
`;

export function register(server: McpServer): void {
  server.registerTool(
    'create_star',
    {
      title: 'Create Star',
      description:
        'Create a star (atomic). Prefer draw_star or get_drawing_guidance for vector-first agent workflows.',
      inputSchema: {
        x: z.number(),
        y: z.number(),
        outer_radius: z.number(),
        inner_radius: z.number(),
        points: z.number().int().min(3).optional().default(5),
        fill: colorSchema,
        stroke: strokeSchema,
        layer_name: z.string().optional(),
        name: z.string().optional(),
        coordinate_system: coordinateSystemSchema,
      },
      annotations: WRITE_ANNOTATIONS,
    },
    async (params) => executeToolJsx(jsxCode, params, { activate: true, resolveCoordinate: true }),
  );
}
