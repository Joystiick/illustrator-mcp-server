import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';
import type { SocOp } from '../../agent/chunking.js';
import { loadLibrarySources, SOC_INCLUDES } from '../../agent/library-loader.js';
import { formatEnvelope, type ExternalEnvelope } from '../../errors/envelope.js';
import { executeAgentJsx, formatEnvelopeResult } from '../tool-executor.js';
import { AGENT_READ_ANNOTATIONS } from './annotations.js';

export type { SocOp };
/** @deprecated Use TOOL_ANNOTATIONS or AGENT_READ_ANNOTATIONS from ./annotations.js */
export const READ_ANNOTATIONS = AGENT_READ_ANNOTATIONS;

/** Libraries required by checkpoint.jsx (manifest dependency order). */
export const CHECKPOINT_LIBRARIES = ['polyfills', 'snapshot', 'mcp_id', 'checkpoint'] as const;

export const targetSelectorSchema = z
  .object({
    type: z.enum(['selection', 'layer', 'all', 'query', 'compound', 'id', 'spatial']),
    ids: z.array(z.string()).optional(),
    layer: z.string().optional(),
  })
  .passthrough();

export const batchOptionsSchema = z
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

const SOC_BATCH_JSX = `
var batchResult = executeOpBatch(params.ops, params.options || {});
writeResultFile(RESULT_PATH, internalOk(batchResult, params._operation));
`;

export async function runAgentJsx<T = unknown>(
  jsxBody: string,
  params: unknown,
  options: {
    libraries: string[];
    operation: string;
    activate?: boolean;
    heavy?: boolean;
    diagnostics?: Record<string, unknown>;
    images?: Array<{ data: string; mimeType: string }>;
  },
): Promise<CallToolResult> {
  const raw = await executeAgentJsx(jsxBody, params, {
    libraries: options.libraries,
    libraryLoader: loadLibrarySources,
    activate: options.activate ?? true,
    heavy: options.heavy ?? false,
    operation: options.operation,
  });
  const envelope = formatEnvelope<T>(raw, options.operation, options.diagnostics);
  return formatEnvelopeResult(envelope, options.images);
}

/** @deprecated Use runAgentJsx */
export const runAgentTool = runAgentJsx;

export function agentEnvelopeResult(
  payload: unknown,
  operation: string,
  diagnostics?: Record<string, unknown>,
  images?: Array<{ data: string; mimeType: string }>,
): CallToolResult {
  const envelope = formatEnvelope(payload, operation, diagnostics);
  return formatEnvelopeResult(envelope, images);
}

export async function runAgentJsxStep<T = unknown>(
  jsxBody: string,
  params: unknown,
  options: {
    libraries: string[];
    operation: string;
    activate?: boolean;
    heavy?: boolean;
    diagnostics?: Record<string, unknown>;
  },
): Promise<{ envelope: ExternalEnvelope<T> }> {
  const raw = await executeAgentJsx(jsxBody, params, {
    libraries: options.libraries,
    libraryLoader: loadLibrarySources,
    activate: options.activate ?? true,
    heavy: options.heavy ?? false,
    operation: options.operation,
  });
  return { envelope: formatEnvelope<T>(raw, options.operation, options.diagnostics) };
}

export function agentStepToToolResult(
  envelope: ExternalEnvelope<unknown>,
  images?: Array<{ data: string; mimeType: string }>,
): CallToolResult {
  return formatEnvelopeResult(envelope, images);
}

export async function runSocBatch(
  ops: SocOp[],
  input: { options?: Record<string, unknown> },
  operation: string,
): Promise<CallToolResult> {
  return runAgentJsx(
    SOC_BATCH_JSX,
    { ops, options: input.options ?? {}, _operation: operation },
    {
      libraries: [...SOC_INCLUDES],
      operation,
      activate: true,
    },
  );
}
