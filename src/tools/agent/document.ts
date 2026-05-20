import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const JSX_BODY = `
var params = readParamsFile(PARAMS_PATH);
var action = params.action;
var result;
if (action === "create") {
  var preset = params.preset || DocumentPreset;
  var doc = app.documents.add(preset);
  result = { name: doc.name, uuid: doc.name };
} else if (action === "open") {
  var f = new File(params.file_path);
  var doc = app.open(f);
  result = { name: doc.name };
} else if (action === "save") {
  var doc = app.activeDocument;
  if (params.file_path) {
    var sf = new File(params.file_path);
    doc.saveAs(sf);
  } else {
    doc.save();
  }
  result = { name: doc.name, saved: true };
} else if (action === "close") {
  var d = app.activeDocument;
  var name = d.name;
  if (params.save) d.save();
  d.close(params.save ? SaveOptions.SAVECHANGES : SaveOptions.DONOTSAVECHANGES);
  result = { closed: name };
} else if (action === "info") {
  var doc = app.activeDocument;
  result = {
    name: doc.name,
    width: doc.width,
    height: doc.height,
    artboardCount: doc.artboards.length
  };
} else {
  writeResultFile(RESULT_PATH, internalErr({ message: "Unknown action" }, "document"));
}
if (result !== undefined) {
  writeResultFile(RESULT_PATH, internalOk(result, "document"));
}
`;

export function register(server: McpServer): void {
  server.registerTool(
    'document',
    {
      title: 'Document',
      description: 'Unified document create|open|save|close|info (jinkeda illustrator_document style).',
      inputSchema: {
        action: z.enum(['create', 'open', 'save', 'close', 'info']),
        file_path: z.string().optional(),
        save: z.boolean().optional(),
        preset: z.record(z.string(), z.unknown()).optional(),
      },
      annotations: TOOL_ANNOTATIONS.document,
    },
    async (params) =>
      runAgentJsx(JSX_BODY, params, {
        libraries: ['polyfills'],
        operation: 'document',
        activate: true,
      }),
  );
}
