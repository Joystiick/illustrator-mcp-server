import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { SOC_INCLUDES } from '../../agent/library-loader.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const targetSelectorSchema = z
  .object({
    type: z.enum(['selection', 'layer', 'all', 'query', 'compound', 'id', 'spatial']),
    ids: z.array(z.string()).optional(),
    layer: z.string().optional(),
  })
  .passthrough()
  .describe('SOC target selector (defaults to current selection)');

const batchOptionsSchema = z
  .object({
    strict: z.boolean().optional(),
    stopOnError: z.boolean().optional(),
    rollback: z.boolean().optional(),
    snapshot: z.boolean().optional(),
    trace: z.boolean().optional(),
    summaryOnly: z.boolean().optional(),
    journal: z.boolean().optional(),
  })
  .optional();

const SOC_TASK_VERSION = '2.3';

const JSX_RUN_SINGLE_OP = `
var op = {
  task: params._task,
  params: params._opParams,
  targets: params.targets || { type: "selection" }
};
var batchResult = executeOpBatch([op], params.options || {});
writeResultFile(RESULT_PATH, internalOk(batchResult, params._operation));
`;

/** Single-op execute_task payload (compute_soc_batch single-op / batch.ops[0] shape). */
export function buildExecuteTaskPayload(input: {
  task: string;
  params: Record<string, unknown>;
  targets?: z.infer<typeof targetSelectorSchema>;
}): {
  task: string;
  version: string;
  targets: z.infer<typeof targetSelectorSchema>;
  params: Record<string, unknown>;
} {
  return {
    task: input.task,
    version: SOC_TASK_VERSION,
    targets: input.targets ?? { type: 'selection' },
    params: input.params,
  };
}

function resolveAlignTask(
  axis: 'horizontal' | 'vertical',
  mode: string,
): { task: string; params: Record<string, unknown> } {
  if (axis === 'horizontal') {
    if (!['left', 'center', 'right'].includes(mode)) {
      throw new Error(`mode must be left, center, or right for horizontal align (got "${mode}")`);
    }
    return { task: 'align_horizontal', params: { mode } };
  }
  if (!['top', 'middle', 'bottom'].includes(mode)) {
    throw new Error(`mode must be top, middle, or bottom for vertical align (got "${mode}")`);
  }
  return { task: 'align_vertical', params: { mode } };
}

function buildAlignOpParams(input: {
  axis: 'horizontal' | 'vertical';
  mode: string;
  key_object?: string;
  reference?: 'targets' | 'artboard';
  coordinate?: number;
}): { task: string; params: Record<string, unknown> } {
  const resolved = resolveAlignTask(input.axis, input.mode);
  if (input.key_object) resolved.params.key_id = input.key_object;
  if (input.reference) resolved.params.reference = input.reference;
  if (input.coordinate !== undefined) resolved.params.coordinate = input.coordinate;
  return resolved;
}

function buildDistributeOpParams(input: {
  axis: 'horizontal' | 'vertical';
  mode: 'gap' | 'center';
  spacing?: number;
}): { task: string; params: Record<string, unknown> } {
  const task =
    input.axis === 'horizontal' ? 'distribute_horizontal' : 'distribute_vertical';
  const params: Record<string, unknown> = { mode: input.mode };
  if (input.spacing !== undefined) params.spacing = input.spacing;
  return { task, params };
}

async function runAlignDistributeOp(
  operation: string,
  task: string,
  opParams: Record<string, unknown>,
  input: {
    targets?: z.infer<typeof targetSelectorSchema>;
    options?: z.infer<typeof batchOptionsSchema>;
  },
) {
  const executeTaskPayload = buildExecuteTaskPayload({
    task,
    params: opParams,
    targets: input.targets,
  });
  return runAgentJsx(JSX_RUN_SINGLE_OP, {
    _task: task,
    _opParams: opParams,
    _operation: operation,
    targets: input.targets,
    options: input.options,
  }, {
    libraries: SOC_INCLUDES,
    operation,
    activate: true,
    diagnostics: { execute_task_payload: executeTaskPayload },
  });
}

const alignSocInputSchema = {
  axis: z.enum(['horizontal', 'vertical']).describe('Alignment axis'),
  mode: z
    .enum(['left', 'center', 'right', 'top', 'middle', 'bottom'])
    .describe('Horizontal: left|center|right. Vertical: top|middle|bottom.'),
  key_object: z
    .string()
    .optional()
    .describe('MCP ID of key object (maps to ops_align key_id)'),
  reference: z
    .enum(['targets', 'artboard'])
    .optional()
    .describe('Reference when key_object is not set'),
  coordinate: z
    .number()
    .optional()
    .describe('Explicit coordinate in document space (overrides key_object and reference)'),
  targets: targetSelectorSchema.optional(),
  options: batchOptionsSchema,
};

const distributeSocInputSchema = {
  axis: z.enum(['horizontal', 'vertical']).describe('Distribution axis'),
  mode: z
    .enum(['gap', 'center'])
    .optional()
    .default('gap')
    .describe('gap: edge spacing; center: center-to-center'),
  spacing: z
    .number()
    .optional()
    .describe('Fixed spacing in pt; omit to auto-distribute within the current span'),
  targets: targetSelectorSchema.optional(),
  options: batchOptionsSchema,
};

export function register(server: McpServer): void {
  server.registerTool(
    'align_soc',
    {
      title: 'Align (SOC)',
      description:
        'Align targets via ops_align (align_horizontal / align_vertical). ' +
        'Thin wrapper that builds a single-op execute_task payload and runs executeOpBatch. ' +
        'Use key_object for key-object alignment (others align to that item).',
      inputSchema: alignSocInputSchema,
      annotations: TOOL_ANNOTATIONS.align_soc,
    },
    async (params) => {
      const { task, params: opParams } = buildAlignOpParams(params);
      return runAlignDistributeOp('align_soc', task, opParams, params);
    },
  );

  server.registerTool(
    'distribute_soc',
    {
      title: 'Distribute (SOC)',
      description:
        'Distribute targets via ops_align (distribute_horizontal / distribute_vertical). ' +
        'Requires at least 3 targets. Builds a single-op execute_task payload.',
      inputSchema: distributeSocInputSchema,
      annotations: TOOL_ANNOTATIONS.distribute_soc,
    },
    async (params) => {
      const { task, params: opParams } = buildDistributeOpParams({
        axis: params.axis,
        mode: params.mode ?? 'gap',
        spacing: params.spacing,
      });
      return runAlignDistributeOp('distribute_soc', task, opParams, params);
    },
  );
}
