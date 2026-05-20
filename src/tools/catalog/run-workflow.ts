import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { loadWorkflow, type WorkflowStep } from '../../catalog/catalog-loader.js';
import { runSocBatch } from '../agent/shared.js';

function substituteParams(
  value: unknown,
  vars: Record<string, unknown>,
): unknown {
  if (typeof value === 'string') {
    return value.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
      const v = vars[key];
      return v === undefined ? value : String(v);
    });
  }
  if (Array.isArray(value)) return value.map((v) => substituteParams(v, vars));
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = substituteParams(v, vars);
    }
    return out;
  }
  return value;
}

function socOpsFromSteps(steps: WorkflowStep[], vars: Record<string, unknown>) {
  const ops: Array<{ task: string; params?: Record<string, unknown>; targets?: Record<string, unknown> }> = [];
  const manual: Array<{ index: number; tool: string; description?: string }> = [];

  steps.forEach((step, i) => {
    if (step.soc?.task) {
      ops.push({
        task: step.soc.task,
        params: substituteParams(step.soc.params ?? {}, vars) as Record<string, unknown>,
        targets: substituteParams(step.soc.targets ?? {}, vars) as Record<string, unknown>,
      });
      return;
    }
    if (step.tool) {
      manual.push({
        index: i + 1,
        tool: step.tool,
        description: step.description,
      });
    }
  });

  return { ops, manual };
}

export function register(server: McpServer): void {
  server.registerTool(
    'run_workflow',
    {
      title: 'Run Workflow',
      description:
        'Expand a workflow YAML pack: runs embedded SOC steps via execute_task batch; returns manual tool steps for the agent.',
      inputSchema: {
        workflow_id: z.string().min(1),
        variables: z.record(z.string(), z.unknown()).optional(),
        dry_run: z.boolean().default(false).describe('If true, only return the plan without executing'),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ workflow_id, variables, dry_run }) => {
      const wf = loadWorkflow(workflow_id);
      const vars = variables ?? {};
      const { ops, manual } = socOpsFromSteps(wf.steps, vars);

      if (dry_run || ops.length === 0) {
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(
                {
                  workflow_id: wf.id,
                  title: wf.title,
                  dry_run: true,
                  soc_op_count: ops.length,
                  soc_ops: ops,
                  manual_tool_steps: manual,
                  hint:
                    manual.length > 0
                      ? 'Invoke manual_tool_steps in order, or add soc: blocks to the workflow YAML.'
                      : 'No SOC steps in workflow; nothing to auto-run.',
                },
                null,
                2,
              ),
            },
          ],
        };
      }

      return runSocBatch(ops, {}, `run_workflow:${wf.id}`);
    },
  );
}
