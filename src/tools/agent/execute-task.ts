import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

import { z } from 'zod';

import { shouldChunk, type SocOp } from '../../agent/chunking.js';

import { captureAnnotatedPreview } from '../../vlm/preview.js';

import { formatEnvelope } from '../../errors/envelope.js';

import { formatEnvelopeResult } from '../tool-executor.js';

import { batchOptionsSchema, runSocBatch } from './shared.js';

import { TOOL_ANNOTATIONS } from './annotations.js';



const opSchema = z.object({

  task: z.string().describe('SOC op name (e.g. element_create, style_set_fill)'),

  params: z.record(z.string(), z.unknown()).optional(),

  targets: z.record(z.string(), z.unknown()).optional(),

  when: z.unknown().optional(),

  unless: z.unknown().optional(),

});



export function register(server: McpServer): void {

  server.registerTool(

    'execute_task',

    {

      title: 'Execute SOC Task Batch',

      description:

        'Run a batch of SOC operations via executeOpBatch. ' +

        'Large op lists are split into chunks (default 25 ops) with merged results. ' +

        'Returns annotated VLM preview on success when preview is true.',

      inputSchema: {

        ops: z.array(opSchema).min(1).describe('Ordered SOC operations'),

        options: batchOptionsSchema.describe('executeOpBatch options (strict, rollback, trace, etc.)'),

        preview: z.boolean().optional().default(true).describe('Attach VLM preview image'),

      },

      annotations: TOOL_ANNOTATIONS.execute_task,

    },

    async (params) => {

      const ops = params.ops as SocOp[];

      const chunked = shouldChunk(ops);



      const batchResult = await runSocBatch(ops, { options: params.options }, 'execute_task');

      const batchText = batchResult.content[0];

      if (batchText?.type !== 'text') return batchResult;



      const envelope = JSON.parse(batchText.text) as {

        ok: boolean;

        result?: Record<string, unknown>;

        diagnostics?: Record<string, unknown>;

      };



      envelope.diagnostics = {

        ...envelope.diagnostics,

        op_count: ops.length,

        chunked,

      };



      if (!envelope.ok || params.preview === false) {

        return {

          content: [{ type: 'text', text: JSON.stringify(envelope, null, 2) }],

          isError: !envelope.ok,

        };

      }



      const batchReport = envelope.result ?? {};

      if (batchReport.ok === false) {

        return {

          content: [{ type: 'text', text: JSON.stringify(envelope, null, 2) }],

          isError: true,

        };

      }



      const images: Array<{ data: string; mimeType: string }> = [];

      try {

        const preview = await captureAnnotatedPreview();

        images.push({ data: preview.imageBase64, mimeType: preview.mimeType });

        envelope.result = {

          ...batchReport,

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



      return formatEnvelopeResult(

        formatEnvelope(envelope.result, 'execute_task', envelope.diagnostics),

        images,

      );

    },

  );

}


