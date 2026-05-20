import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { SocOp } from '../../agent/chunking.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import {
  batchOptionsSchema,
  runSocBatch,
  targetSelectorSchema,
} from './shared.js';

const countParamsSchema = z.object({
  expected: z.number().describe('Expected item count'),
  operator: z
    .enum(['eq', 'gte', 'lte', 'gt', 'lt'])
    .optional()
    .describe('Comparison operator (default: eq)'),
  layer: z
    .string()
    .optional()
    .describe('Count page items on this layer instead of resolved targets'),
  targets: targetSelectorSchema.optional(),
});

const boundsParamsSchema = z.object({
  artboardIndex: z
    .number()
    .int()
    .nonnegative()
    .optional()
    .describe('Artboard index for bounds check (default: active)'),
  targets: targetSelectorSchema.optional(),
});

const existsParamsSchema = z.object({
  ids: z.array(z.string().min(1)).min(1).describe('MCP IDs that must exist in the document'),
});

const checkSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('count') }).merge(countParamsSchema),
  z.object({ type: z.literal('bounds') }).merge(boundsParamsSchema),
  z.object({ type: z.literal('exists') }).merge(existsParamsSchema),
]);

const inputSchema = {
  assert_count: countParamsSchema.optional().describe('Assert selection/layer item count'),
  assert_bounds: boundsParamsSchema.optional().describe('Assert targets are within artboard bounds'),
  assert_exists: existsParamsSchema.optional().describe('Assert MCP IDs exist in the document'),
  checks: z
    .array(checkSchema)
    .optional()
    .describe('Additional or sole assertions (supports multiple of the same kind)'),
  targets: targetSelectorSchema
    .optional()
    .describe('Default targets for assert_count / assert_bounds when not set per check'),
  options: batchOptionsSchema,
};

export type AssertLayoutInput = {
  assert_count?: z.infer<typeof countParamsSchema>;
  assert_bounds?: z.infer<typeof boundsParamsSchema>;
  assert_exists?: z.infer<typeof existsParamsSchema>;
  checks?: z.infer<typeof checkSchema>[];
  targets?: z.infer<typeof targetSelectorSchema>;
  options?: z.infer<typeof batchOptionsSchema>;
};

function opForCount(
  params: z.infer<typeof countParamsSchema>,
  defaultTargets?: z.infer<typeof targetSelectorSchema>,
): SocOp {
  const { targets, expected, operator, layer } = params;
  const op: SocOp = {
    task: 'assert_count',
    params: { expected, ...(operator ? { operator } : {}), ...(layer ? { layer } : {}) },
  };
  const resolvedTargets = targets ?? defaultTargets;
  if (resolvedTargets && !layer) op.targets = resolvedTargets;
  return op;
}

function opForBounds(
  params: z.infer<typeof boundsParamsSchema>,
  defaultTargets?: z.infer<typeof targetSelectorSchema>,
): SocOp {
  const { targets, artboardIndex } = params;
  const op: SocOp = {
    task: 'assert_bounds',
    params: artboardIndex !== undefined ? { artboardIndex } : {},
  };
  op.targets = targets ?? defaultTargets ?? { type: 'selection' };
  return op;
}

function opForExists(params: z.infer<typeof existsParamsSchema>): SocOp {
  return { task: 'assert_exists', params: { ids: params.ids } };
}

/** Build SOC batch ops from shorthand fields and/or checks array. */
export function buildAssertLayoutOps(input: AssertLayoutInput): SocOp[] {
  const ops: SocOp[] = [];
  const defaultTargets = input.targets;

  if (input.assert_count) ops.push(opForCount(input.assert_count, defaultTargets));
  if (input.assert_bounds) ops.push(opForBounds(input.assert_bounds, defaultTargets));
  if (input.assert_exists) ops.push(opForExists(input.assert_exists));

  for (const check of input.checks ?? []) {
    if (check.type === 'count') ops.push(opForCount(check, defaultTargets));
    else if (check.type === 'bounds') ops.push(opForBounds(check, defaultTargets));
    else ops.push(opForExists(check));
  }

  return ops;
}

export function register(server: McpServer): void {
  server.registerTool(
    'assert_layout',
    {
      title: 'Assert Layout',
      description: `Run layout assertions via SOC (assert_count, assert_bounds, assert_exists).

Use after edits to verify structure: item counts, artboard containment, and MCP ID presence.
Runs a read-only executeOpBatch — same engine as execute_task, specialized for QA checks.

Examples:
- Selection has exactly 3 items: assert_count { expected: 3 }
- IDs exist: assert_exists { ids: ["logo_a", "logo_b"] }
- Selection in active artboard: assert_bounds { targets: { type: "selection" } }`,
      inputSchema,
      annotations: TOOL_ANNOTATIONS.assert_layout,
    },
    async (params) => {
      const parsed = z
        .object(inputSchema)
        .refine(
          (p) =>
            Boolean(
              p.assert_count ||
                p.assert_bounds ||
                p.assert_exists ||
                (p.checks && p.checks.length > 0),
            ),
          {
            message:
              'Provide at least one of assert_count, assert_bounds, assert_exists, or checks',
          },
        )
        .safeParse(params);

      if (!parsed.success) {
        return {
          content: [{ type: 'text', text: JSON.stringify(parsed.error.format(), null, 2) }],
          isError: true,
        };
      }

      const ops = buildAssertLayoutOps(parsed.data);
      return runSocBatch(
        ops,
        { options: { strict: true, ...parsed.data.options } },
        'assert_layout',
      );
    },
  );
}
