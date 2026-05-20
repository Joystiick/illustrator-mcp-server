import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { SOC_INCLUDES } from '../../agent/library-loader.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const JSX_BODY = `
var params = readParamsFile(PARAMS_PATH);
var compoundOp = {
  task: "compound",
  params: { ops: params.ops, atomic: params.atomic !== false },
  targets: { type: "document" }
};
var batchResult = executeOpBatch([compoundOp], params.options || {});
writeResultFile(RESULT_PATH, internalOk(batchResult, "execute_compound"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'execute_compound',
    {
      title: 'Execute Compound SOC Sequence',
      description:
        'Run a compound meta-op sequence with $prev / $prevAll ID forwarding between sub-ops.',
      inputSchema: {
        ops: z.array(z.record(z.string(), z.unknown())).describe('Sub-operations in order'),
        atomic: z.boolean().optional().default(true).describe('Rollback all on any failure'),
        options: z.record(z.string(), z.unknown()).optional().describe('Batch options passed to executeOpBatch'),
      },
      annotations: TOOL_ANNOTATIONS.execute_compound,
    },
    async (params) =>
      runAgentJsx(JSX_BODY, params, {
        libraries: SOC_INCLUDES,
        operation: 'execute_compound',
        activate: true,
      }),
  );
}
