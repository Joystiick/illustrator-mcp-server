import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { resetCadence } from '../../src/agent/cadence.js';
import { captureInputSchema } from './helpers/tool-schema.js';

vi.mock('../../src/executor/jsx-runner.js', () => ({
  executeJsx: vi.fn(),
  executeJsxHeavy: vi.fn(),
}));

vi.mock('../../src/vlm/preview.js', () => ({
  captureAnnotatedPreview: vi.fn(),
  capture_preview: vi.fn(),
}));

import { executeJsx, executeJsxHeavy } from '../../src/executor/jsx-runner.js';
import { captureAnnotatedPreview, capture_preview } from '../../src/vlm/preview.js';
import { register } from '../../src/tools/agent/execute-script.js';

const mockExecuteJsx = vi.mocked(executeJsx);
const mockExecuteJsxHeavy = vi.mocked(executeJsxHeavy);
const mockCapturePreview = vi.mocked(captureAnnotatedPreview);
const mockCapturePreviewFn = vi.mocked(capture_preview);

type ToolHandler = (params: Record<string, unknown>) => Promise<{ content: Array<{ type: string; text?: string }> }>;

function captureHandler(reg: (server: McpServer) => void): ToolHandler {
  let handler: ToolHandler | undefined;
  const server = {
    registerTool: vi.fn((_name: string, _config: unknown, fn: ToolHandler) => {
      handler = fn;
    }),
  } as unknown as McpServer;
  reg(server);
  if (!handler) {
    throw new Error('execute_script handler was not registered');
  }
  return handler;
}

function parseEnvelope(result: { content: Array<{ type: string; text?: string }> }) {
  const text = result.content[0]?.text;
  if (!text) throw new Error('missing text content');
  return JSON.parse(text) as {
    ok: boolean;
    result?: Record<string, unknown>;
    diagnostics?: Record<string, unknown>;
  };
}

describe('execute_script (mocked executeJsx)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetCadence();
    mockExecuteJsx.mockResolvedValue({ ok: true, data: { value: 42 } });
    mockCapturePreview.mockResolvedValue({
      imageBase64: 'aGVsbG8=',
      mimeType: 'image/png',
      annotationMap: [],
      domMap: { nodes: [], summary: '' },
      width: 100,
      height: 80,
      outputPath: '/tmp/preview.png',
    });
  });

  describe('input schema', () => {
    it('accepts a minimal script payload', () => {
      const schema = captureInputSchema(register);
      const parsed = schema.safeParse({ script: 'var x = 1;' });
      expect(parsed.success, JSON.stringify(parsed.error?.format())).toBe(true);
    });

    it('accepts optional agent fields', () => {
      const schema = captureInputSchema(register);
      const parsed = schema.safeParse({
        script: 'var x = 1;',
        includes: ['geometry'],
        auto_tag_ids: 'delta',
        preview: false,
        final_step: true,
      });
      expect(parsed.success, JSON.stringify(parsed.error?.format())).toBe(true);
    });

    it('rejects payloads without script', () => {
      const schema = captureInputSchema(register);
      expect(schema.safeParse({}).success).toBe(false);
      expect(schema.safeParse({ includes: ['geometry'] }).success).toBe(false);
    });

    it('rejects invalid auto_tag_ids', () => {
      const schema = captureInputSchema(register);
      expect(schema.safeParse({ script: 'x', auto_tag_ids: 'layer' }).success).toBe(false);
    });

    it('rejects non-string script', () => {
      const schema = captureInputSchema(register);
      expect(schema.safeParse({ script: 123 }).success).toBe(false);
    });
  });

  describe('handler', () => {
    it('returns an ok envelope without Illustrator transport', async () => {
      const handler = captureHandler(register);
      const result = await handler({ script: 'var x = 1;' });

      expect(mockExecuteJsx).toHaveBeenCalledTimes(1);
      expect(mockExecuteJsxHeavy).not.toHaveBeenCalled();

      const envelope = parseEnvelope(result);
      expect(envelope.ok).toBe(true);
      expect(envelope.result).toEqual({ value: 42 });
    });

    it('embeds user script in wrapped JSX', async () => {
      const handler = captureHandler(register);
      await handler({ script: 'var a = 1;', includes: ['layout'] });

      const jsxCode = mockExecuteJsx.mock.calls[0]?.[0] as string;
      expect(jsxCode).toContain('var a = 1;');
      expect(jsxCode).toContain('__mcp_result');
    });

    it('forwards tool params to executeJsx', async () => {
      const handler = captureHandler(register);
      await handler({ script: 'var a = 1;', includes: ['layout'] });

      expect(mockExecuteJsx).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          script: 'var a = 1;',
          includes: ['layout'],
        }),
        { activate: true },
      );
    });

    it('attaches VLM preview when final_step is true', async () => {
      const handler = captureHandler(register);
      const result = await handler({ script: 'x', final_step: true });

      expect(mockCapturePreview).toHaveBeenCalled();
      expect(result.content.some((c) => c.type === 'image')).toBe(true);

      const envelope = parseEnvelope(result);
      expect(envelope.result).toMatchObject({
        value: 42,
        preview: expect.objectContaining({
          width: 100,
          height: 80,
          annotationMap: [],
        }),
      });
    });

    it('loads auto_tag libraries when auto_tag_ids is delta', async () => {
      const handler = captureHandler(register);
      await handler({ script: 'x', auto_tag_ids: 'delta' });

      const jsxCode = mockExecuteJsx.mock.calls[0]?.[0] as string;
      expect(jsxCode).toContain('// --- library: auto_tag ---');
    });

    it('skips auto_tag libraries when auto_tag_ids is off', async () => {
      const handler = captureHandler(register);
      await handler({ script: 'x', auto_tag_ids: 'off' });

      const jsxCode = mockExecuteJsx.mock.calls[0]?.[0] as string;
      expect(jsxCode).not.toContain('// --- library: auto_tag ---');
    });
  });
});
