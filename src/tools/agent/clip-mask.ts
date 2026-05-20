import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { SOC_INCLUDES } from '../../agent/library-loader.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const JSX_BODY = `
var params = readParamsFile(PARAMS_PATH);
var op = {
  task: "clip_create",
  params: {
    clip_id: params.clip_id,
    content_ids: params.content_ids,
    dryRun: params.dry_run === true
  },
  targets: { type: "document" }
};
var batchResult = executeOpBatch([op], {});
writeResultFile(RESULT_PATH, internalOk(batchResult, "clip_create"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'clip_create',
    {
      title: 'Create Clipping Mask',
      description: 'Create clipping mask via ops_group clip_create with optional dryRun.',
      inputSchema: {
        clip_id: z.string(),
        content_ids: z.array(z.string()),
        dry_run: z.boolean().optional().default(false),
      },
      annotations: TOOL_ANNOTATIONS.clip_create,
    },
    async (params) =>
      runAgentJsx(JSX_BODY, params, {
        libraries: SOC_INCLUDES,
        operation: 'clip_create',
        activate: true,
      }),
  );
}
