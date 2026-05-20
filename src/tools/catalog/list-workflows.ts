import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { AGENT_READ_ANNOTATIONS } from '../agent/annotations.js';
import { listWorkflowIds, loadWorkflow } from '../../catalog/catalog-loader.js';

export function register(server: McpServer): void {
  server.registerTool(
    'list_workflows',
    {
      title: 'List Workflows',
      description: 'List workflow pack ids from tool-catalog/workflows/*.yaml.',
      inputSchema: {},
      annotations: AGENT_READ_ANNOTATIONS,
    },
    async () => {
      const ids = listWorkflowIds();
      const workflows = ids.map((id) => {
        try {
          const wf = loadWorkflow(id);
          return {
            id: wf.id,
            title: wf.title,
            description: wf.description,
            step_count: wf.steps.length,
          };
        } catch (err) {
          return { id, error: err instanceof Error ? err.message : String(err) };
        }
      });
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                count: workflows.length,
                resource_uri: 'illustrator://catalog/workflows',
                workflows,
              },
              null,
              2,
            ),
          },
        ],
      };
    },
  );
}
