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
    var cr = params.corner_radius || 8;
    var targetLayer = resolveTargetLayer(doc, params.layer_name);
    var rect = targetLayer.pathItems.roundedRectangle(top, left, params.width, params.height, cr, cr);
    applyOptionalFill(rect, params.fill);
    applyStroke(rect, params.stroke, rect.stroked);
    if (params.name) rect.name = params.name;
    var uuid = ensureUUID(rect);
    writeResultFile(RESULT_PATH, { uuid: uuid, coordinateSystem: coordSystem, verified: verifyItem(rect, coordSystem, abRect) });
  } catch (e) {
    writeResultFile(RESULT_PATH, { error: true, message: "Failed to create rounded rectangle: " + e.message, line: e.line });
  }
}
`;

export function register(server: McpServer): void {
  server.registerTool(
    'create_rounded_rectangle',
    {
      title: 'Create Rounded Rectangle',
      description:
        'Create a rounded rectangle (atomic). Prefer draw_rounded_rect or get_drawing_guidance for agents.',
      inputSchema: {
        x: z.number(),
        y: z.number(),
        width: z.number(),
        height: z.number(),
        corner_radius: z.number().optional().default(8),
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
