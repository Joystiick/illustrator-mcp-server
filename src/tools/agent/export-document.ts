import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { executeJsxHeavy } from '../../executor/jsx-runner.js';
import { formatEnvelope } from '../../errors/envelope.js';
import { readImageDimensions } from '../../utils/image-header.js';
import { exportToolJsx } from '../export/export.js';
import { exportPdfToolJsx } from '../export/export-pdf.js';
import { coerceBoolean } from '../modify/shared.js';
import { formatEnvelopeResult } from '../tool-executor.js';
import { TOOL_ANNOTATIONS } from './annotations.js';

const activeArtboardIndexJsx = `
var preflight = preflightChecks();
if (preflight) {
  writeResultFile(RESULT_PATH, preflight);
} else {
  writeResultFile(RESULT_PATH, { index: app.activeDocument.artboards.getActiveArtboardIndex() });
}
`;

function resolveOutputPath(outputPath?: string): string | undefined {
  if (!outputPath) return undefined;
  const dir = dirname(outputPath);
  if (existsSync(dir)) {
    try {
      return join(realpathSync(dir), basename(outputPath));
    } catch {
      return outputPath;
    }
  }
  return outputPath;
}

type ExportResult = {
  success?: boolean;
  output_path?: string;
  format?: string;
  error?: boolean;
  message?: string;
};

export function register(server: McpServer): void {
  server.registerTool(
    'export_document',
    {
      title: 'Export Document',
      description:
        'Export the active artboard (PNG, JPG, SVG) or document (PDF) to disk. ' +
        'Uses the same ExtendScript as `export` and `export_pdf`. ' +
        'For PNG/JPG, set include_image=true to return base64 image content plus header-derived dimensions.',
      inputSchema: {
        format: z.enum(['png', 'jpg', 'svg', 'pdf']).describe('Export format'),
        output_path: z
          .string()
          .optional()
          .describe(
            'Output file path. If omitted, auto-generates next to the document (or ~/Desktop when unsaved)',
          ),
        include_image: coerceBoolean
          .optional()
          .describe('For PNG/JPG: include exported file as base64 image in the response'),
      },
      annotations: TOOL_ANNOTATIONS.export_document,
    },
    async (params) => {
      const output_path = resolveOutputPath(params.output_path);
      const diagnostics: Record<string, unknown> = {
        format: params.format,
        output_path: output_path ?? null,
        include_image: params.include_image === true,
      };

      let raw: unknown;
      if (params.format === 'pdf') {
        raw = await executeJsxHeavy(exportPdfToolJsx, { output_path });
      } else {
        const abRaw = (await executeJsxHeavy(activeArtboardIndexJsx, {})) as {
          index?: number;
          error?: boolean;
          message?: string;
        };
        if (abRaw.error || typeof abRaw.index !== 'number') {
          return formatEnvelopeResult(formatEnvelope(abRaw, 'export_document', diagnostics));
        }
        raw = await executeJsxHeavy(exportToolJsx, {
          target: `artboard:${abRaw.index}`,
          format: params.format,
          output_path,
        });
      }

      const exportResult = raw as ExportResult;
      if (exportResult.output_path) {
        diagnostics.resolved_output_path = exportResult.output_path;
      }

      const images: Array<{ data: string; mimeType: string }> = [];
      if (
        params.include_image === true &&
        (params.format === 'png' || params.format === 'jpg') &&
        exportResult.success &&
        exportResult.output_path &&
        existsSync(exportResult.output_path)
      ) {
        const dims = readImageDimensions(exportResult.output_path);
        if (dims) {
          diagnostics.image_width = dims.width;
          diagnostics.image_height = dims.height;
        }
        images.push({
          data: readFileSync(exportResult.output_path).toString('base64'),
          mimeType: params.format === 'png' ? 'image/png' : 'image/jpeg',
        });
      }

      const envelope = formatEnvelope(raw, 'export_document', diagnostics);
      return formatEnvelopeResult(envelope, images.length > 0 ? images : undefined);
    },
  );
}
