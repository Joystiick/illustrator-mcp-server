import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { SOC_INCLUDES } from '../../agent/library-loader.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const JSX_BODY = `
var params = readParamsFile(PARAMS_PATH);
var mode = params.mode || "smooth";
var pts = params.points || [];
var op;
if (mode === "arc") {
  op = { task: "element_create", params: { kind: "arc", points: pts, radius: params.radius }, targets: { type: "document" } };
} else if (mode === "rounded_polygon") {
  op = { task: "element_create", params: { kind: "rounded_polygon", points: pts, radius: params.radius || 8 }, targets: { type: "document" } };
} else {
  op = { task: "element_create", params: { kind: "smooth", points: pts, tension: params.tension || 0.5 }, targets: { type: "document" } };
}
var batchResult = executeOpBatch([op], {});
writeResultFile(RESULT_PATH, internalOk(batchResult, "create_curve"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'create_curve',
    {
      title: 'Create Curve',
      description: 'Create smooth, arc, or rounded_polygon paths via curves.jsx / geo_ir SOC ops.',
      inputSchema: {
        mode: z.enum(['smooth', 'arc', 'rounded_polygon']).default('smooth'),
        points: z.array(z.tuple([z.number(), z.number()])),
        tension: z.number().optional(),
        radius: z.number().optional(),
      },
      annotations: TOOL_ANNOTATIONS.create_curve,
    },
    async (params) =>
      runAgentJsx(JSX_BODY, params, {
        libraries: SOC_INCLUDES,
        operation: 'create_curve',
        activate: true,
      }),
  );
}
