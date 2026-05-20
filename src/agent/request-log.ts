import { appendFile, mkdir } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { isInternalEnvelope } from '../errors/envelope.js';

const LOG_DIR = join(homedir(), '.illustrator-mcp', 'logs');

let sessionFile: string | null = null;

function sessionLogPath(): string {
  if (!sessionFile) {
    const stamp = new Date()
      .toISOString()
      .replace(/[-:T]/g, '')
      .slice(0, 15);
    sessionFile = join(LOG_DIR, `session_${stamp}.jsonl`);
  }
  return sessionFile;
}

/** True when `ILLUSTRATOR_MCP_REQUEST_LOG=1`. */
export function isRequestLogEnabled(): boolean {
  return process.env.ILLUSTRATOR_MCP_REQUEST_LOG === '1';
}

/** Infer success from internal envelope or legacy `{ error: true }` shapes. */
export function inferAgentResultOk(result: unknown): boolean {
  if (isInternalEnvelope(result)) return result.ok;
  if (result && typeof result === 'object') {
    const r = result as Record<string, unknown>;
    if (r.error === true) return false;
    if (r.ok === false) return false;
  }
  return true;
}

export interface AgentToolLogEntry {
  tool: string;
  operation: string;
  duration_ms: number;
  ok: boolean;
}

/** Append one JSON-lines record; failures are swallowed. */
export async function logAgentToolCall(entry: AgentToolLogEntry): Promise<void> {
  if (!isRequestLogEnabled()) return;
  try {
    await mkdir(LOG_DIR, { recursive: true });
    const line = JSON.stringify({
      ts: new Date().toISOString(),
      tool: entry.tool,
      operation: entry.operation,
      duration_ms: entry.duration_ms,
      ok: entry.ok,
    });
    await appendFile(sessionLogPath(), `${line}\n`, 'utf8');
  } catch {
    /* logging must not affect tool execution */
  }
}

/** Time an agent tool call and emit a structured log line when enabled. */
export async function withAgentToolLog<T>(
  tool: string,
  operation: string,
  fn: () => Promise<T>,
  okFromResult?: (result: T) => boolean,
): Promise<T> {
  const start = performance.now();
  let ok = true;
  try {
    const result = await fn();
    ok = okFromResult ? okFromResult(result) : inferAgentResultOk(result);
    return result;
  } catch (err) {
    ok = false;
    throw err;
  } finally {
    const duration_ms = Math.round(performance.now() - start);
    void logAgentToolCall({ tool, operation, duration_ms, ok });
  }
}
