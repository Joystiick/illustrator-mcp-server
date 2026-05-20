import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { parseSvgPathD } from '../../geometry/svg-path.js';
import { resolvePathD } from '../../geometry/svg-file.js';
import { resolveLibraries } from '../../agent/library-loader.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const IMPORT_JSX = `
var doc = app.activeDocument;
var targetLayer = resolveTargetLayer(doc, params.layer_name);
var rings = params.rings;
var ox = params.x || 0;
var oy = params.y || 0;
var ids = [];

for (var ri = 0; ri < rings.length; ri++) {
  var ring = rings[ri];
  var pts = [];
  for (var pi = 0; pi < ring.points.length; pi++) {
    pts.push([ring.points[pi][0] + ox, ring.points[pi][1] + oy]);
  }

  var path = targetLayer.pathItems.add();
  var ilPoints = [];
  for (var ii = 0; ii < pts.length; ii++) {
    var pos = pointXY(pts[ii][0], pts[ii][1]);
    ilPoints.push([pos.left, pos.top]);
  }
  path.setEntirePath(ilPoints);
  path.closed = ring.closed !== false;

  if (params.fill_color) {
    path.filled = true;
    path.fillColor = makeRGBColor(params.fill_color.r, params.fill_color.g, params.fill_color.b);
  }
  if (params.stroke_color) {
    path.stroked = true;
    path.strokeColor = makeRGBColor(params.stroke_color.r, params.stroke_color.g, params.stroke_color.b);
    if (typeof params.stroke_width === "number") {
      path.strokeWidth = params.stroke_width;
    }
  }

  var id = _geometryUUID();
  setMcpId(path, id);
  ids.push(id);
}

writeResultFile(RESULT_PATH, internalOk({ ids: ids, count: ids.length }, "path_import_svg"));
`;

const rgbColorSchema = z.object({
  r: z.number().min(0).max(255),
  g: z.number().min(0).max(255),
  b: z.number().min(0).max(255),
});

export function register(server: McpServer): void {
  server.registerTool(
    'path_import_svg',
    {
      title: 'Import SVG Path',
      description:
        'Parse an SVG path d string (or SVG file) in Node and create Illustrator paths. Coordinates are artboard-relative (x from left, y from top, positive down).',
      inputSchema: {
        path_d: z.string().optional().describe('SVG path d attribute string'),
        svg_file: z.string().optional().describe('Path to an SVG file (uses first path d attribute)'),
        x: z.number().optional().default(0).describe('X offset (points from artboard left)'),
        y: z.number().optional().default(0).describe('Y offset (points from artboard top, positive down)'),
        fill_color: rgbColorSchema.optional().describe('RGB fill color'),
        stroke_color: rgbColorSchema.optional().describe('RGB stroke color'),
        stroke_width: z.number().optional().describe('Stroke width in points'),
        layer_name: z.string().optional().describe('Target layer name (created if missing)'),
      },
      annotations: TOOL_ANNOTATIONS.path_import_svg,
    },
    async (params) => {
      if (!params.path_d && !params.svg_file) {
        return runAgentJsx(
          `writeResultFile(RESULT_PATH, internalErr({ message: "Either path_d or svg_file is required" }, "path_import_svg"));`,
          {},
          { libraries: resolveLibraries(['geometry']), operation: 'path_import_svg' },
        );
      }

      let pathD: string;
      try {
        pathD = await resolvePathD(params);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return runAgentJsx(
          `writeResultFile(RESULT_PATH, internalErr({ message: ${JSON.stringify(message)} }, "path_import_svg"));`,
          {},
          { libraries: resolveLibraries(['geometry']), operation: 'path_import_svg' },
        );
      }

      let rings;
      try {
        rings = parseSvgPathD(pathD);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        return runAgentJsx(
          `writeResultFile(RESULT_PATH, internalErr({ message: ${JSON.stringify(message)} }, "path_import_svg"));`,
          {},
          { libraries: resolveLibraries(['geometry']), operation: 'path_import_svg' },
        );
      }

      if (rings.length === 0) {
        return runAgentJsx(
          `writeResultFile(RESULT_PATH, internalErr({ message: "No path geometry in SVG path" }, "path_import_svg"));`,
          {},
          { libraries: resolveLibraries(['geometry']), operation: 'path_import_svg' },
        );
      }

      return runAgentJsx(
        IMPORT_JSX,
        {
          rings: rings.map((r) => ({ points: r.points, closed: r.closed })),
          x: params.x ?? 0,
          y: params.y ?? 0,
          fill_color: params.fill_color,
          stroke_color: params.stroke_color,
          stroke_width: params.stroke_width,
          layer_name: params.layer_name,
        },
        {
          libraries: resolveLibraries(['geometry']),
          operation: 'path_import_svg',
          activate: true,
        },
      );
    },
  );
}
