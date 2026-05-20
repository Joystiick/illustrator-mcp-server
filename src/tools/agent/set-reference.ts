import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const JSX_BODY = `
var params = readParamsFile(PARAMS_PATH);
var doc = app.activeDocument;
var f = new File(params.file_path);
var placed = doc.placedItems.add();
placed.file = f;
placed.position = [params.x, params.y];
if (params.width && params.height) {
  var b = placed.geometricBounds;
  var w = b[2] - b[0];
  var h = b[1] - b[3];
  if (w > 0 && h > 0) {
    placed.resize((params.width / w) * 100, (params.height / h) * 100);
  }
}
placed.locked = params.locked !== false;
var uuid = ensureUUID(placed);
writeResultFile(RESULT_PATH, internalOk({ uuid: uuid, locked: placed.locked }, "set_reference"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'set_reference',
    {
      title: 'Set Reference Image',
      description: 'Place a locked reference image for VLM alignment workflows.',
      inputSchema: {
        file_path: z.string(),
        x: z.number().default(0),
        y: z.number().default(0),
        width: z.number().optional(),
        height: z.number().optional(),
        locked: z.boolean().optional().default(true),
      },
      annotations: TOOL_ANNOTATIONS.set_reference,
    },
    async (params) =>
      runAgentJsx(JSX_BODY, params, {
        libraries: ['polyfills', 'mcp_id'],
        operation: 'set_reference',
        activate: true,
      }),
  );
}
