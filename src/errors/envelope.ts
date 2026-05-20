import { type ErrorCode, suggestionsFor } from './codes.js';

export interface InternalEnvelope<T = unknown> {
  ok: boolean;
  data?: T;
  error?: { message: string; line?: number; operation?: string };
  operation?: string;
}

export interface ExternalEnvelope<T = unknown> {
  ok: boolean;
  result?: T;
  error?: { code: string; message: string; line?: number; suggestions?: string[] };
  diagnostics?: Record<string, unknown>;
  warnings?: string[];
}

export function isInternalEnvelope(v: unknown): v is InternalEnvelope {
  return typeof v === 'object' && v !== null && 'ok' in v;
}

function classifyMessage(message: string): ErrorCode {
  const m = message.toLowerCase();
  if (m.includes('no document') || m.includes('not open')) return 'V002';
  if (m.includes('illustrator') && (m.includes('running') || m.includes('not found'))) return 'C001';
  if (m.includes('boolean') || m.includes('clipper')) return 'G001';
  if (m.includes('svg')) return 'SVG001';
  if (m.includes('occlusion') || m.includes('blocked')) return 'Q001';
  return 'R001';
}

export function formatEnvelope<T>(
  raw: unknown,
  operation: string,
  diagnostics?: Record<string, unknown>,
): ExternalEnvelope<T> {
  if (isInternalEnvelope(raw)) {
    if (raw.ok) {
      return {
        ok: true,
        result: raw.data as T,
        diagnostics: { operation: raw.operation ?? operation, ...diagnostics },
      };
    }
    const code = classifyMessage(raw.error?.message ?? 'Unknown error');
    return {
      ok: false,
      error: {
        code,
        message: raw.error?.message ?? 'Unknown error',
        line: raw.error?.line,
        suggestions: suggestionsFor(code),
      },
      diagnostics: { operation: raw.operation ?? operation, ...diagnostics },
    };
  }

  if (raw && typeof raw === 'object' && 'error' in raw && (raw as { error: unknown }).error === true) {
    const legacy = raw as { message?: string; line?: number };
    const code = classifyMessage(legacy.message ?? 'Unknown error');
    return {
      ok: false,
      error: {
        code,
        message: legacy.message ?? 'Unknown error',
        line: legacy.line,
        suggestions: suggestionsFor(code),
      },
      diagnostics: { operation, legacy: true, ...diagnostics },
    };
  }

  return {
    ok: true,
    result: raw as T,
    diagnostics: { operation, ...diagnostics },
  };
}
