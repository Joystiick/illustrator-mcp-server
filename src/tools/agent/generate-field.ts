import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { SOC_INCLUDES } from '../../agent/library-loader.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const JSX_BODY = `
var params = readParamsFile(PARAMS_PATH);
var doc = app.activeDocument;
var bounds = params.bounds;
var cols = params.grid_size || 32;
var rows = params.grid_size || 32;
var seed = params.seed || 1;
var rng = seededRandom(seed);
var fieldFn;
if (params.field_type === "fbm") {
  fieldFn = function(ix, iy) { return fbmNoise(ix * 0.1, iy * 0.1, 4, 0.5, 2.0, rng); };
} else if (params.field_type === "ridged") {
  fieldFn = function(ix, iy) { return ridgedNoise(ix * 0.1, iy * 0.1, 4, 0.5, 2.0, rng); };
} else {
  fieldFn = function(ix, iy) { return valueNoise(ix * 0.1, iy * 0.1, rng); };
}
var segments = marchingSquares(fieldFn, cols, rows, 0.5, 1);
var polylines = chainSegments(segments);
var targetLayer = resolveTargetLayer(doc, params.output_layer);
var created = [];
for (var pi = 0; pi < polylines.length; pi++) {
  var pl = polylines[pi];
  var pts = [];
  for (var pj = 0; pj < pl.length; pj++) {
    pts.push([bounds.x + pl[pj][0], bounds.y + pl[pj][1]]);
  }
  if (pts.length >= 2) {
    var item = drawPathPoints(targetLayer, pts, false, { filled: false, stroked: true });
    if (item) created.push(ensureUUID(item));
  }
}
writeResultFile(RESULT_PATH, internalOk({ created: created, polylineCount: polylines.length }, "generate_field"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'generate_field',
    {
      title: 'Generate Field',
      description: 'Procedural noise/fBm/ridged field via marching squares into paths.',
      inputSchema: {
        field_type: z.enum(['noise', 'fbm', 'ridged']).default('noise'),
        bounds: z.object({ x: z.number(), y: z.number(), w: z.number(), h: z.number() }),
        seed: z.number().optional(),
        grid_size: z.number().optional().default(32),
        output_layer: z.string().optional(),
      },
      annotations: TOOL_ANNOTATIONS.generate_field,
    },
    async (params) =>
      runAgentJsx(JSX_BODY, params, {
        libraries: [...SOC_INCLUDES, 'generative'],
        operation: 'generate_field',
        activate: true,
      }),
  );
}
