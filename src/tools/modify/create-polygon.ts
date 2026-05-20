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
    var poly = targetLayer.pathItems.polygon(top, left, params.radius, params.sides || 6);
    applyOptionalFill(poly, params.fill);
    applyStroke(poly, params.stroke, poly.stroked);
    if (params.name) poly.name = params.name;
    var uuid = ensureUUID(poly);
    writeResultFile(RESULT_PATH, { uuid: uuid, coordinateSystem: coordSystem, verified: verifyItem(poly, coordSystem, abRect) });
  } catch (e) {
    writeResultFile(RESULT_PATH, { error: true, message: "Failed to create polygon: " + e.message, line: e.line });
  }
}
`;

export function register(server: McpServer): void {
  server.registerTool(
    'create_polygon',
    {
      title: 'Create Polygon',
      description:
        'Create a regular polygon (atomic). Prefer draw_polygon or get_drawing_guidance for agents.',
      inputSchema: {
        x: z.number(),
        y: z.number(),
        radius: z.number(),
        sides: z.number().int().min(3).optional().default(6),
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
