import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const appendFile = vi.fn().mockResolvedValue(undefined);
const mkdir = vi.fn().mockResolvedValue(undefined);

vi.mock('node:fs/promises', () => ({
  appendFile: (...args: unknown[]) => appendFile(...args),
  mkdir: (...args: unknown[]) => mkdir(...args),
}));

describe('request-log', () => {
  const env = process.env.ILLUSTRATOR_MCP_REQUEST_LOG;

  beforeEach(() => {
    appendFile.mockClear();
    mkdir.mockClear();
    vi.resetModules();
  });

  afterEach(() => {
    if (env === undefined) delete process.env.ILLUSTRATOR_MCP_REQUEST_LOG;
    else process.env.ILLUSTRATOR_MCP_REQUEST_LOG = env;
  });

  it('is disabled unless ILLUSTRATOR_MCP_REQUEST_LOG=1', async () => {
    delete process.env.ILLUSTRATOR_MCP_REQUEST_LOG;
    const { isRequestLogEnabled } = await import('../../src/agent/request-log.js');
    expect(isRequestLogEnabled()).toBe(false);

    process.env.ILLUSTRATOR_MCP_REQUEST_LOG = '1';
    vi.resetModules();
    const mod = await import('../../src/agent/request-log.js');
    expect(mod.isRequestLogEnabled()).toBe(true);
  });

  it('inferAgentResultOk reads internal envelopes', async () => {
    const { inferAgentResultOk } = await import('../../src/agent/request-log.js');
    expect(inferAgentResultOk({ ok: true, data: {} })).toBe(true);
    expect(inferAgentResultOk({ ok: false, error: { message: 'x' } })).toBe(false);
    expect(inferAgentResultOk({ error: true, message: 'legacy' })).toBe(false);
  });

  it('writes JSON-lines with tool, operation, duration_ms, ok', async () => {
    process.env.ILLUSTRATOR_MCP_REQUEST_LOG = '1';
    const { withAgentToolLog } = await import('../../src/agent/request-log.js');

    await withAgentToolLog('execute_script', 'execute_script', async () => ({ ok: true }));

    expect(appendFile).toHaveBeenCalled();
    const line = String(appendFile.mock.calls[0]?.[1]);
    const entry = JSON.parse(line.trim()) as Record<string, unknown>;
    expect(entry.tool).toBe('execute_script');
    expect(entry.operation).toBe('execute_script');
    expect(typeof entry.duration_ms).toBe('number');
    expect(entry.ok).toBe(true);
    expect(typeof entry.ts).toBe('string');
  });

  it('does not write when logging is disabled', async () => {
    delete process.env.ILLUSTRATOR_MCP_REQUEST_LOG;
    vi.resetModules();
    const { withAgentToolLog } = await import('../../src/agent/request-log.js');

    await withAgentToolLog('execute_script', 'execute_script', async () => ({ ok: true }));
    expect(appendFile).not.toHaveBeenCalled();
  });
});
