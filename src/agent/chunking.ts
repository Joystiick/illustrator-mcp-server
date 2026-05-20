/**
 * Split large execute_task / executeOpBatch op arrays into chunks and merge results.
 * Prevents ExtendScript memory pressure, bridge truncation, and timeouts.
 */

export const DEFAULT_MAX_OPS_PER_CHUNK = 25;

export interface SocOp {
  task: string;
  params?: Record<string, unknown>;
  targets?: Record<string, unknown>;
  when?: unknown;
  unless?: unknown;
}

export interface ChunkConfig {
  maxOpsPerChunk?: number;
  maxCreateOpsPerChunk?: number;
  useSummaryOnly?: boolean;
  strict?: boolean;
}

export interface OpBatchStats {
  total?: number;
  executed?: number;
  passed?: number;
  failed?: number;
}

export interface OpBatchReport {
  ok?: boolean;
  stats?: OpBatchStats;
  timing?: { total_ms?: number };
  createdIds?: string[];
  errors?: unknown[];
  warnings?: unknown[];
  [key: string]: unknown;
}

export const DEFAULT_CHUNK_CONFIG: Required<ChunkConfig> = {
  maxOpsPerChunk: DEFAULT_MAX_OPS_PER_CHUNK,
  maxCreateOpsPerChunk: 12,
  useSummaryOnly: true,
  strict: true,
};

function isCreateOp(op: SocOp): boolean {
  const task = op.task ?? '';
  return task.startsWith('element_create') || task.startsWith('text_create');
}

export function shouldChunk(ops: SocOp[], config: ChunkConfig = DEFAULT_CHUNK_CONFIG): boolean {
  const maxOps = config.maxOpsPerChunk ?? DEFAULT_MAX_OPS_PER_CHUNK;
  if (ops.length > maxOps) return true;

  const maxCreates = config.maxCreateOpsPerChunk ?? DEFAULT_CHUNK_CONFIG.maxCreateOpsPerChunk;
  const createCount = ops.filter(isCreateOp).length;
  return createCount > maxCreates;
}

/** Split ops into sequential chunks (order preserved). */
export function chunkOps(ops: SocOp[], config: ChunkConfig = DEFAULT_CHUNK_CONFIG): SocOp[][] {
  const maxOps = config.maxOpsPerChunk ?? DEFAULT_MAX_OPS_PER_CHUNK;
  const maxCreates = config.maxCreateOpsPerChunk ?? DEFAULT_CHUNK_CONFIG.maxCreateOpsPerChunk;

  const chunks: SocOp[][] = [];
  let chunk: SocOp[] = [];
  let createsInChunk = 0;

  for (const op of ops) {
    const isCreate = isCreateOp(op);
    const shouldSplit =
      chunk.length >= maxOps || (isCreate && createsInChunk >= maxCreates);

    if (shouldSplit && chunk.length > 0) {
      chunks.push(chunk);
      chunk = [];
      createsInChunk = 0;
    }

    chunk.push(op);
    if (isCreate) createsInChunk += 1;
  }

  if (chunk.length > 0) chunks.push(chunk);
  return chunks;
}

export function mergeChunkResults(
  results: OpBatchReport[],
  createdIds: string[],
): OpBatchReport {
  if (results.length === 0) {
    return {
      ok: true,
      stats: { total: 0, executed: 0, passed: 0, failed: 0 },
      createdIds: [],
      chunks: 0,
    };
  }

  const totalStats: OpBatchStats = { total: 0, executed: 0, passed: 0, failed: 0 };
  let totalMs = 0;
  let allOk = true;
  const allErrors: unknown[] = [];
  const allWarnings: unknown[] = [];

  for (let i = 0; i < results.length; i++) {
    const result = results[i];
    const stats = result.stats ?? {};
    totalStats.total = (totalStats.total ?? 0) + (stats.total ?? 0);
    totalStats.executed = (totalStats.executed ?? 0) + (stats.executed ?? 0);
    totalStats.passed = (totalStats.passed ?? 0) + (stats.passed ?? 0);
    totalStats.failed = (totalStats.failed ?? 0) + (stats.failed ?? 0);

    totalMs += result.timing?.total_ms ?? 0;

    if (result.ok === false) allOk = false;

    for (const err of result.errors ?? []) {
      if (err && typeof err === 'object' && !Array.isArray(err)) {
        allErrors.push({ ...(err as Record<string, unknown>), chunk: i });
      } else {
        allErrors.push(err);
      }
    }

    if (result.warnings) allWarnings.push(...result.warnings);
  }

  return {
    ok: allOk,
    chunks: results.length,
    stats: totalStats,
    timing: { total_ms: totalMs },
    createdIds,
    errors: allErrors.length > 0 ? allErrors : undefined,
    warnings: allWarnings.length > 0 ? allWarnings : undefined,
  };
}

export function estimateChunkCount(ops: SocOp[], config: ChunkConfig = DEFAULT_CHUNK_CONFIG): number {
  if (ops.length === 0) return 0;
  const maxOps = config.maxOpsPerChunk ?? DEFAULT_MAX_OPS_PER_CHUNK;
  return Math.max(1, Math.ceil(ops.length / maxOps));
}
