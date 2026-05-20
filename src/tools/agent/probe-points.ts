import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { capture_preview } from '../../vlm/preview.js';
import { applyProbeOverlay } from '../../vlm/probe-overlay.js';
import { formatEnvelope } from '../../errors/envelope.js';
import { formatEnvelopeResult } from '../tool-executor.js';
import { TOOL_ANNOTATIONS } from './annotations.js';

const probePointSchema = z.object({
  x: z.number().describe('X in artboard screen-space (points, origin top-left)'),
  y: z.number().describe('Y in artboard screen-space (points, Y down)'),
  label: z.string().optional().describe('Display label for the probe marker'),
});

export function register(server: McpServer): void {
  server.registerTool(
    'probe_points',
    {
      title: 'Probe Points Overlay',
      description:
        'Draw labeled crosshair markers at coordinates on the annotated artboard preview PNG (screen-space: origin top-left, Y down).',
      inputSchema: {
        points: z
          .array(probePointSchema)
          .min(1)
          .describe('Coordinates to mark on the preview'),
        artboard_index: z
          .number()
          .int()
          .nonnegative()
          .optional()
          .describe('Artboard index (default: active artboard)'),
        scale: z
          .number()
          .positive()
          .optional()
          .describe('PNG export scale factor (default: 1)'),
        max_labels: z
          .number()
          .int()
          .positive()
          .optional()
          .describe('Max bounding-box labels on the preview (default: 40)'),
      },
      annotations: TOOL_ANNOTATIONS.probe_points,
    },
    async (params) => {
      const scale = params.scale ?? 1;
      const preview = await capture_preview({
        artboard_index: params.artboard_index,
        scale,
        max_labels: params.max_labels,
      });

      const artboardWidthPt = preview.width / scale;
      const artboardHeightPt = preview.height / scale;
      const baseBuf = Buffer.from(preview.imageBase64, 'base64');
      const probed = await applyProbeOverlay(
        baseBuf,
        params.points,
        artboardWidthPt,
        artboardHeightPt,
      );

      const envelope = formatEnvelope(
        {
          width: preview.width,
          height: preview.height,
          artboardWidthPt,
          artboardHeightPt,
          scale,
          probeCount: params.points.length,
          annotation_map: preview.annotationMap,
          dom_map: preview.domMap,
          diagnostics: preview.diagnostics,
          warnings: preview.warnings,
        },
        'probe_points',
      );

      return formatEnvelopeResult(envelope, [
        { data: probed.toString('base64'), mimeType: 'image/png' },
      ]);
    },
  );
}
