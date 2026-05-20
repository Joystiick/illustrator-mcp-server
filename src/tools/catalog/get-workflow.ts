import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_READ_ANNOTATIONS } from '../agent/annotations.js';
import { loadWorkflow, listWorkflowIds } from '../../catalog/catalog-loader.js';

export function register(server: McpServer): void {
  server.registerTool(
    'get_workflow',
    {
      title: 'Get Workflow',
      description: 'Return workflow steps as an ordered tool sequence (no Illustrator execution).',
      inputSchema: {
        workflow_id: z.string().min(1),
      },
      annotations: AGENT_READ_ANNOTATIONS,
    },
    async ({ workflow_id }) => {
      try {
        const wf = loadWorkflow(workflow_id);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(
                {
                  id: wf.id,
                  title: wf.title,
                  description: wf.description,
                  parameters: wf.parameters ?? [],
                  steps: wf.steps.map((s, i) => ({
                    index: i + 1,
                    tool: s.tool ?? null,
                    soc: s.soc ?? null,
                    description: s.description ?? null,
                    params: s.params ?? null,
                  })),
                  hint: 'Call run_workflow to expand SOC steps into execute_task; invoke tool steps manually.',
                },
                null,
                2,
              ),
            },
          ],
        };
      } catch (err) {
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                error: 'not_found',
                workflow_id,
                available: listWorkflowIds(),
                message: err instanceof Error ? err.message : String(err),
              }),
            },
          ],
          isError: true,
        };
      }
    },
  );
}
