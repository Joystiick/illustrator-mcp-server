import { describe, expect, it } from 'vitest';
import { formatEnvelope, isInternalEnvelope } from '../../src/errors/envelope.js';

describe('formatEnvelope', () => {
  it('passes through plain values as ok result', () => {
    const out = formatEnvelope({ items: [1, 2] }, 'get_layers');
    expect(out).toEqual({
      ok: true,
      result: { items: [1, 2] },
      diagnostics: { operation: 'get_layers' },
    });
  });

  it('maps internal success envelope to external result', () => {
    const out = formatEnvelope(
      { ok: true, data: { name: 'Layer 1' }, operation: 'read_layer' },
      'read_layer',
      { tool: 'get_layers' },
    );
    expect(out.ok).toBe(true);
    expect(out.result).toEqual({ name: 'Layer 1' });
    expect(out.diagnostics).toEqual({ operation: 'read_layer', tool: 'get_layers' });
  });

  it('maps internal failure with classified code and suggestions', () => {
    const out = formatEnvelope(
      {
        ok: false,
        error: { message: 'No document is open', line: 12, operation: 'create_rectangle' },
        operation: 'create_rectangle',
      },
      'create_rectangle',
    );
    expect(out.ok).toBe(false);
    expect(out.error?.code).toBe('V002');
    expect(out.error?.message).toBe('No document is open');
    expect(out.error?.line).toBe(12);
    expect(out.error?.suggestions).toContain('Open a document or call create_document first.');
    expect(out.diagnostics?.operation).toBe('create_rectangle');
  });

  it('classifies Illustrator-not-running as C001', () => {
    const out = formatEnvelope(
      { ok: false, error: { message: 'Illustrator is not running' } },
      'ping',
    );
    expect(out.error?.code).toBe('C001');
    expect(out.error?.suggestions?.[0]).toMatch(/Launch Adobe Illustrator/i);
  });

  it('classifies boolean/clipper errors as G001', () => {
    const out = formatEnvelope(
      { ok: false, error: { message: 'boolean op failed in clipper' } },
      'boolean',
    );
    expect(out.error?.code).toBe('G001');
  });

  it('maps legacy { error: true, message } shape', () => {
    const out = formatEnvelope(
      { error: true, message: 'SVG path parse failed', line: 3 },
      'import_svg',
    );
    expect(out.ok).toBe(false);
    expect(out.error?.code).toBe('SVG001');
    expect(out.error?.message).toBe('SVG path parse failed');
    expect(out.error?.line).toBe(3);
    expect(out.diagnostics).toMatchObject({ operation: 'import_svg', legacy: true });
  });
});

describe('isInternalEnvelope', () => {
  it('detects internal envelope objects', () => {
    expect(isInternalEnvelope({ ok: true, data: {} })).toBe(true);
    expect(isInternalEnvelope({ ok: false })).toBe(true);
    expect(isInternalEnvelope({ error: true, message: 'x' })).toBe(false);
    expect(isInternalEnvelope(null)).toBe(false);
  });
});
