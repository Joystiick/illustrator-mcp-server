import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { withAgentToolLog } from '../agent/request-log.js';
import { executeJsx, executeJsxHeavy } from '../executor/jsx-runner.js';
import { formatEnvelope, type ExternalEnvelope } from '../errors/envelope.js';
import { resolveCoordinateSystem } from './session.js';

type ToolParams = Record<string, unknown>;

function ensureToolParams(params: unknown): ToolParams {
  if (params && typeof params === 'object' && !Array.isArray(params)) {
    return params as ToolParams;
  }
  return {};
}

export function formatToolResult(result: unknown): CallToolResult {
  return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
}

export function formatEnvelopeResult<T>(
  envelope: ExternalEnvelope<T>,
  images?: Array<{ data: string; mimeType: string }>,
): CallToolResult {
  const content: CallToolResult['content'] = [
    { type: 'text', text: JSON.stringify(envelope, null, 2) },
  ];
  for (const img of images ?? []) {
    content.push({ type: 'image', data: img.data, mimeType: img.mimeType });
  }
  return { content, isError: envelope.ok === false };
}

export async function executeToolJsx(
  jsxCode: string,
  params: unknown,
  options?: {
    activate?: boolean;
    heavy?: boolean;
    resolveCoordinate?: boolean;
    operation?: string;
    useEnvelope?: boolean;
    diagnostics?: Record<string, unknown>;
  },
): Promise<CallToolResult> {
  const baseParams = ensureToolParams(params);
  const resolvedParams = options?.resolveCoordinate
    ? {
        ...baseParams,
        coordinate_system: await resolveCoordinateSystem(
          baseParams.coordinate_system as 'artboard-web' | 'document' | undefined,
        ),
      }
    : baseParams;

  const result = options?.heavy
    ? await executeJsxHeavy(jsxCode, resolvedParams)
    : await executeJsx(jsxCode, resolvedParams, { activate: options?.activate ?? false });

  if (options?.useEnvelope) {
    const envelope = formatEnvelope(
      result,
      options.operation ?? 'tool',
      options.diagnostics,
    );
    return formatEnvelopeResult(envelope);
  }

  return formatToolResult(result);
}

/** Run JSX built with library preamble (agent tools). */
export async function executeAgentJsx(
  jsxBody: string,
  params: unknown,
  options: {
    libraries: string[];
    activate?: boolean;
    heavy?: boolean;
    operation: string;
    tool?: string;
    libraryLoader: (names: string[]) => string;
  },
): Promise<unknown> {
  const tool = options.tool ?? options.operation;
  return withAgentToolLog(tool, options.operation, async () => {
    const preamble = options.libraryLoader(options.libraries);
    const wrapped = `
${preamble}
var preflight = preflightChecks();
if (preflight) {
  writeResultFile(RESULT_PATH, preflight);
} else {
  try {
    var params = readParamsFile(PARAMS_PATH);
    ${jsxBody}
  } catch (e) {
    writeResultFile(RESULT_PATH, internalErr(e, "${options.operation}"));
  }
}
`;
    return options.heavy
      ? executeJsxHeavy(wrapped, ensureToolParams(params))
      : executeJsx(wrapped, ensureToolParams(params), { activate: options.activate ?? true });
  });
}
