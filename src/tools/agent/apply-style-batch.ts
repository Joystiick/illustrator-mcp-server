import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { resolveLibraries } from '../../agent/library-loader.js';
import { coerceBoolean } from '../modify/shared.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

/** Friendly op names → SOC task names (ops_style.jsx). */
export const STYLE_OP_TASKS = {
  style_fill: 'style_set_fill',
  style_stroke: 'style_set_stroke',
  opacity: 'style_set_opacity',
} as const;

const SOC_TASK_TO_ALIAS: Record<string, string> = {
  style_set_fill: 'style_fill',
  style_set_stroke: 'style_stroke',
  style_set_opacity: 'opacity',
};

const rgbSchema = z.object({
  r: z.number().min(0).max(255),
  g: z.number().min(0).max(255),
  b: z.number().min(0).max(255),
});

const strokeParamsSchema = z
  .object({
    r: z.number().min(0).max(255).optional(),
    g: z.number().min(0).max(255).optional(),
    b: z.number().min(0).max(255).optional(),
    width: z.number().positive().optional(),
  })
  .refine((s) => s.r !== undefined || s.g !== undefined || s.b !== undefined || s.width !== undefined, {
    message: 'stroke requires at least one of r, g, b, or width',
  });

const styleOpSchema = z.object({
  op: z
    .enum(['style_fill', 'style_stroke', 'opacity'])
    .describe('style_fill | style_stroke | opacity'),
  params: z.record(z.string(), z.unknown()),
});

const batchOptionsSchema = z
  .object({
    strict: z.boolean().optional(),
    stopOnError: z.boolean().optional(),
    rollback: coerceBoolean.optional(),
    snapshot: coerceBoolean.optional(),
    trace: coerceBoolean.optional(),
    summaryOnly: coerceBoolean.optional(),
    journal: coerceBoolean.optional(),
  })
  .optional();

export type ApplyStyleBatchInput = {
  uuids: string[];
  fill?: z.infer<typeof rgbSchema>;
  stroke?: z.infer<typeof strokeParamsSchema>;
  opacity?: number;
  ops?: z.infer<typeof styleOpSchema>[];
  options?: z.infer<typeof batchOptionsSchema>;
};

/** Map friendly or SOC task name to style_set_* SOC task. */
export function resolveStyleTaskName(taskOrOp: string): string {
  if (taskOrOp in STYLE_OP_TASKS) {
    return STYLE_OP_TASKS[taskOrOp as keyof typeof STYLE_OP_TASKS];
  }
  if (taskOrOp in SOC_TASK_TO_ALIAS) {
    return taskOrOp;
  }
  throw new Error(`Unknown style op "${taskOrOp}". Use style_fill, style_stroke, or opacity.`);
}

/** Build SOC ops (targets attached in JSX) from shorthand and/or explicit ops. */
export function buildApplyStyleBatchOps(input: ApplyStyleBatchInput): Array<{
  task: string;
  params: Record<string, unknown>;
}> {
  const ops: Array<{ task: string; params: Record<string, unknown> }> = [];

  if (input.fill) {
    ops.push({ task: STYLE_OP_TASKS.style_fill, params: input.fill });
  }
  if (input.stroke) {
    ops.push({ task: STYLE_OP_TASKS.style_stroke, params: input.stroke });
  }
  if (input.opacity !== undefined) {
    ops.push({ task: STYLE_OP_TASKS.opacity, params: { opacity: input.opacity } });
  }

  for (const entry of input.ops ?? []) {
    ops.push({
      task: resolveStyleTaskName(entry.op),
      params: entry.params,
    });
  }

  return ops;
}

const APPLY_STYLE_LIBRARIES = resolveLibraries(['ops_style']);

const APPLY_STYLE_BATCH_JSX = `
    function resolveTargetIdsFromUuids(uuids) {
      var ids = [];
      var missing = [];
      for (var i = 0; i < uuids.length; i++) {
        var uuid = uuids[i];
        var item = findItemByUUID(uuid);
        if (!item) {
          missing.push(uuid);
          continue;
        }
        var mcpId = extractMcpIdFromNote(item.note);
        if (!mcpId) {
          mcpId = uuid;
          ensureMcpIdTag(item, mcpId);
        }
        if (typeof heapRegister === "function") {
          heapRegister(mcpId, item);
        }
        ids.push(mcpId);
      }
      return { ids: ids, missing: missing };
    }

    function normalizeStyleTask(taskOrOp) {
      if (taskOrOp === "style_fill") return "style_set_fill";
      if (taskOrOp === "style_stroke") return "style_set_stroke";
      if (taskOrOp === "opacity") return "style_set_opacity";
      return taskOrOp;
    }

    var uuids = params.uuids || [];
    var resolved = resolveTargetIdsFromUuids(uuids);
    if (resolved.ids.length === 0) {
      writeResultFile(RESULT_PATH, internalErr(
        new Error("No objects resolved for uuids" + (resolved.missing.length ? ": " + resolved.missing.join(", ") : "")),
        "apply_style_batch"
      ));
    } else {
      var targets = { type: "id", ids: resolved.ids };
      var ops = [];
      var rawOps = params.ops || [];
      for (var oi = 0; oi < rawOps.length; oi++) {
        var entry = rawOps[oi];
        if (!entry || !entry.task) continue;
        ops.push({
          task: normalizeStyleTask(entry.task),
          targets: entry.targets || targets,
          params: entry.params || {}
        });
      }
      if (!ops.length) {
        writeResultFile(RESULT_PATH, internalErr(
          new Error("Provide fill, stroke, opacity, and/or ops"),
          "apply_style_batch"
        ));
      } else {
        var batchResult = executeOpBatch(ops, params.options || {});
        if (resolved.missing.length) {
          if (!batchResult.warnings) batchResult.warnings = [];
          batchResult.warnings.push("Unresolved uuids: " + resolved.missing.join(", "));
        }
        writeResultFile(RESULT_PATH, internalOk(batchResult, "apply_style_batch"));
      }
    }
`;

export function register(server: McpServer): void {
  server.registerTool(
    'apply_style_batch',
    {
      title: 'Apply Style Batch',
      description:
        'Apply fill, stroke, and/or opacity to objects by UUID via SOC (style_set_fill, style_set_stroke, style_set_opacity). ' +
        'Shorthand: fill/stroke/opacity on uuids. Or ops with style_fill | style_stroke | opacity aliases.',
      inputSchema: {
        uuids: z
          .array(z.string().min(1))
          .min(1)
          .describe('Object UUIDs (note header) or MCP IDs (@mcp:id=)'),
        fill: rgbSchema.optional().describe('RGB fill for all targets'),
        stroke: strokeParamsSchema.optional().describe('Stroke color/width for all targets'),
        opacity: z
          .number()
          .min(0)
          .max(100)
          .optional()
          .describe('Opacity 0–100 for all targets'),
        ops: z
          .array(styleOpSchema)
          .optional()
          .describe('Extra style ops (aliases map to style_set_* SOC tasks)'),
        options: batchOptionsSchema.describe('executeOpBatch options'),
      },
      annotations: TOOL_ANNOTATIONS.apply_style_batch,
    },
    async (params) => {
      const parsed = z
        .object({
          uuids: z.array(z.string().min(1)).min(1),
          fill: rgbSchema.optional(),
          stroke: strokeParamsSchema.optional(),
          opacity: z.number().min(0).max(100).optional(),
          ops: z.array(styleOpSchema).optional(),
          options: batchOptionsSchema,
        })
        .refine(
          (p) =>
            Boolean(
              p.fill ||
                p.stroke ||
                p.opacity !== undefined ||
                (p.ops && p.ops.length > 0),
            ),
          { message: 'Provide at least one of fill, stroke, opacity, or ops' },
        )
        .safeParse(params);

      if (!parsed.success) {
        return {
          content: [{ type: 'text', text: JSON.stringify(parsed.error.format(), null, 2) }],
          isError: true,
        };
      }

      const ops = buildApplyStyleBatchOps(parsed.data);
      return runAgentJsx(
        APPLY_STYLE_BATCH_JSX,
        {
          uuids: parsed.data.uuids,
          ops,
          options: parsed.data.options ?? {},
        },
        {
          libraries: APPLY_STYLE_LIBRARIES,
          operation: 'apply_style_batch',
          activate: true,
        },
      );
    },
  );
}
