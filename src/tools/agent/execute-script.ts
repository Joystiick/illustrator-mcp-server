import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { SCRIPT_DEFAULT_INCLUDES } from '../../agent/library-loader.js';
import { bumpScriptCadence, shouldAutoPreview } from '../../agent/cadence.js';
import { formatEnvelope } from '../../errors/envelope.js';
import { executeAgentJsx, formatEnvelopeResult } from '../tool-executor.js';
import { loadLibrarySources } from '../../agent/library-loader.js';
import { captureAnnotatedPreview } from '../../vlm/preview.js';
import { TOOL_ANNOTATIONS } from './annotations.js';

function buildScriptBody(userScript: string): string {
  const escaped = userScript.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  return `
var params = readParamsFile(PARAMS_PATH);
var __mcp_result;
var __scriptFailed = false;
try {
  __mcp_result = eval('(function(){ ${escaped} })()');
} catch (scriptErr) {
  __scriptFailed = true;
  writeResultFile(RESULT_PATH, internalErr(scriptErr, "execute_script"));
}
if (!__scriptFailed) {
  writeResultFile(RESULT_PATH, internalOk(__mcp_result, "execute_script"));
}
`;
}

export function register(server: McpServer): void {
  server.registerTool(
    'execute_script',
    {
      title: 'Execute ExtendScript',
      description:
        'Run arbitrary ExtendScript in Illustrator with SOC library preamble. Optional VLM preview on cadence. Note: Illustrator will be activated during execution.',
      inputSchema: {
        script: z.string().describe('ExtendScript body (function body statements)'),
        includes: z
          .array(z.string())
          .optional()
          .describe('Library names from manifest.json (default: polyfills, geometry, layout, validate, mcp_id)'),
        preview: z.boolean().optional().describe('Force VLM annotated preview on success'),
        final_step: z.boolean().optional().describe('Treat as final step (always preview)'),
        auto_tag_ids: z
          .enum(['off', 'delta', 'converge'])
          .optional()
          .describe('Post-run MCP ID tagging mode (use auto_tag_ids tool for full control)'),
      },
      annotations: TOOL_ANNOTATIONS.execute_script,
    },
    async (params) => {
      const includes = params.includes?.length ? params.includes : [...SCRIPT_DEFAULT_INCLUDES];
      if (params.auto_tag_ids && params.auto_tag_ids !== 'off') {
        includes.push('item_ref', 'auto_tag');
      }

      bumpScriptCadence();
      const raw = await executeAgentJsx(buildScriptBody(params.script), params, {
        libraries: includes,
        libraryLoader: loadLibrarySources,
        activate: true,
        operation: 'execute_script',
        tool: 'execute_script',
      });

      const payload =
        raw &&
        typeof raw === 'object' &&
        'result' in raw &&
        !('ok' in (raw as object))
          ? (raw as { result: unknown }).result
          : raw;

      const envelope = formatEnvelope(payload, 'execute_script');
      const images: Array<{ data: string; mimeType: string }> = [];

      if (envelope.ok && shouldAutoPreview(params)) {
        try {
          const preview = await captureAnnotatedPreview();
          images.push({ data: preview.imageBase64, mimeType: preview.mimeType });
          envelope.result = {
            ...(typeof envelope.result === 'object' && envelope.result !== null
              ? (envelope.result as Record<string, unknown>)
              : { value: envelope.result }),
            preview: {
              width: preview.width,
              height: preview.height,
              annotationMap: preview.annotationMap,
              domMap: preview.domMap,
            },
          };
        } catch {
          /* preview optional */
        }
      }

      return formatEnvelopeResult(envelope, images);
    },
  );
}
