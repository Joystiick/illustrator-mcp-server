import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import type { SocOp } from '../../agent/chunking.js';
import { runSocBatch } from '../agent/shared.js';

export type RunSocOpOptions = {
  batchOptions?: Record<string, unknown>;
  operation?: string;
};

/**
 * Run a single SOC operation via the same path as `execute_task` (executeOpBatch).
 */
export async function runSocOp(
  task: string,
  params?: Record<string, unknown>,
  targets?: Record<string, unknown>,
  options?: RunSocOpOptions,
): Promise<CallToolResult> {
  const op: SocOp = { task };
  if (params !== undefined) op.params = params;
  if (targets !== undefined) op.targets = targets;
  const operation = options?.operation ?? task;
  return runSocBatch([op], { options: options?.batchOptions }, operation);
}
