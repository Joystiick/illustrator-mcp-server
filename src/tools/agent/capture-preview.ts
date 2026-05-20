import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

import { z } from 'zod';

import { capture_preview } from '../../vlm/preview.js';

import { agentEnvelopeResult } from './shared.js';

import { TOOL_ANNOTATIONS } from './annotations.js';



export const clipBoxSchema = z.object({

  x: z.number().describe('Left edge in artboard coordinates (points, origin top-left, Y increases downward)'),

  y: z.number().describe('Top edge in screen Y-down artboard coordinates (points)'),

  width: z.number().positive().describe('Crop width in artboard points'),

  height: z.number().positive().describe('Crop height in artboard points'),

});



export function register(server: McpServer): void {

  server.registerTool(

    'capture_preview',

    {

      title: 'Capture Annotated Preview',

      description:

        'Export the active artboard as a PNG with numbered bounding-box overlays for VLM grounding. ' +

        'Optional clip_box crops a regional viewport (jinkeda-style zoom) in artboard coordinates.',

      inputSchema: {

        artboard_index: z.number().int().min(0).optional().describe('Artboard index (default: active)'),

        scale: z.number().positive().optional().describe('Export scale factor (default 1)'),

        max_labels: z.number().int().positive().optional().describe('Max overlay labels (default 40)'),

        clip_box: clipBoxSchema

          .optional()

          .describe(

            'Regional crop {x,y,width,height} in artboard coordinates (Y-down). ' +

              'Returns a zoomed viewport; item bounds are rebased to the clip origin.',

          ),

        show_rulers: z

          .boolean()

          .optional()

          .describe(

            'Overlay coordinate rulers on top/left edges (artboard points, Y-down). ' +

              'With clip_box, labels use the cropped viewport origin.',

          ),

      },

      annotations: TOOL_ANNOTATIONS.capture_preview,

    },

    async (params) => {

      const preview = await capture_preview({

        artboard_index: params.artboard_index,

        scale: params.scale,

        max_labels: params.max_labels,

        clip_box: params.clip_box,

        show_rulers: params.show_rulers,

      });



      return agentEnvelopeResult(

        {

          ok: true,

          data: {

            width: preview.width,

            height: preview.height,

            mime_type: preview.mimeType,

            annotation_map: preview.annotationMap,

            dom_map: preview.domMap,

            clip_box: preview.clipBox ?? null,

          },

        },

        'capture_preview',

        { output_path: preview.outputPath },

        [{ data: preview.imageBase64, mimeType: preview.mimeType }],

      );

    },

  );

}


