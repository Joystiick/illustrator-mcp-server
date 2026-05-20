import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { SOC_INCLUDES } from '../../agent/library-loader.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const JSX_BODY = `
var report = runSOCTests();
writeResultFile(RESULT_PATH, internalOk(report, "run_soc_tests"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'run_soc_tests',
    {
      title: 'Run SOC Tests',
      description: 'Development tool: run runSOCTests() from test_soc.jsx and return report.',
      inputSchema: {},
      annotations: TOOL_ANNOTATIONS.run_soc_tests,
    },
    async () =>
      runAgentJsx(JSX_BODY, {}, {
        libraries: [...SOC_INCLUDES, 'test_soc'],
        operation: 'run_soc_tests',
        activate: true,
        heavy: true,
      }),
  );
}
