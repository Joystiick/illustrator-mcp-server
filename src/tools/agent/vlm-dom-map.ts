import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { captureAnnotatedPreview } from '../../vlm/preview.js';
import { formatEnvelope } from '../../errors/envelope.js';
import { formatEnvelopeResult } from '../tool-executor.js';
import { TOOL_ANNOTATIONS } from './annotations.js';

export function register(server: McpServer): void {
  server.registerTool(
    'vlm_dom_map',
    {
      title: 'VLM DOM Map',
      description:
        'Return annotation map and spatial DOM relations without requiring image parsing by the client.',
      inputSchema: {
        artboard_index: z.number().optional(),
        scale: z.number().optional(),
        max_labels: z.number().optional(),
        include_image: z.boolean().optional().default(false),
      },
      annotations: TOOL_ANNOTATIONS.vlm_dom_map,
    },
    async (params) => {
      const preview = await captureAnnotatedPreview({
        artboard_index: params.artboard_index,
        scale: params.scale,
        max_labels: params.max_labels,
      });
      const envelope = formatEnvelope(
        {
          width: preview.width,
          height: preview.height,
          annotationMap: preview.annotationMap,
          domMap: preview.domMap,
        },
        'vlm_dom_map',
      );
      const images = params.include_image
        ? [{ data: preview.imageBase64, mimeType: preview.mimeType }]
        : undefined;
      return formatEnvelopeResult(envelope, images);
    },
  );
}
