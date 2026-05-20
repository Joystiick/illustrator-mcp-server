import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { VALIDATE_OP_INCLUDES } from '../../agent/library-loader.js';
import { runAgentJsx } from './shared.js';
import { TOOL_ANNOTATIONS } from './annotations.js';

const JSX_BODY = `
var result = validateOpParams(params.task, params.params || {});
writeResultFile(RESULT_PATH, internalOk(result, "validate_op"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'validate_op',
    {
      title: 'Validate SOC Op Parameters',
      description:
        'Schema-check a single SOC op (task + params) via contracts.jsx validateOpParams. ' +
        'Use before execute_task to catch missing or mistyped parameters without mutating the document.',
      inputSchema: {
        task: z.string().describe('SOC op name (e.g. element_create, layer_create)'),
        params: z
          .record(z.string(), z.unknown())
          .optional()
          .describe('Op parameters object to validate against OP_PARAM_SCHEMAS'),
      },
      annotations: TOOL_ANNOTATIONS.validate_op,
    },
    async (params) => {
      return runAgentJsx<{ ok: boolean; errors: unknown[] }>(JSX_BODY, params, {
        libraries: [...VALIDATE_OP_INCLUDES],
        operation: 'validate_op',
        activate: false,
      });
    },
  );
}
