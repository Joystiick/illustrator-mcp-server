import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { SocOp } from '../../agent/chunking.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { batchOptionsSchema, runSocBatch } from './shared.js';

const rgbSchema = z.object({
  r: z.number(),
  g: z.number(),
  b: z.number(),
});

function rgbFromInput(input: {
  fill?: z.infer<typeof rgbSchema>;
  r?: number;
  g?: number;
  b?: number;
}): z.infer<typeof rgbSchema> | undefined {
  if (input.fill) return input.fill;
  if (input.r !== undefined) {
    return { r: input.r, g: input.g ?? 0, b: input.b ?? 0 };
  }
  return undefined;
}

function buildTextCreateParams(input: {
  contents: string;
  id?: string;
  x?: number;
  y?: number;
  layer?: string;
  name?: string;
  font_size?: number;
  font_name?: string;
  font_family?: string;
  fill?: z.infer<typeof rgbSchema>;
  r?: number;
  g?: number;
  b?: number;
}): Record<string, unknown> {
  const opParams: Record<string, unknown> = { contents: input.contents };
  if (input.id) opParams.id = input.id;
  if (input.x !== undefined) opParams.x = input.x;
  if (input.y !== undefined) opParams.y = input.y;
  if (input.layer) opParams.layer = input.layer;
  if (input.name) opParams.name = input.name;
  if (input.font_size !== undefined) opParams.fontSize = input.font_size;
  const font = input.font_name ?? input.font_family;
  if (font) opParams.fontFamily = font;
  const fill = rgbFromInput(input);
  if (fill) opParams.fill = fill;
  return opParams;
}

function buildTextStyleParams(input: {
  font_size?: number;
  font_name?: string;
  font_family?: string;
  fill?: z.infer<typeof rgbSchema>;
  r?: number;
  g?: number;
  b?: number;
  tracking?: number;
}): Record<string, unknown> {
  const opParams: Record<string, unknown> = {};
  if (input.font_size !== undefined) opParams.fontSize = input.font_size;
  const font = input.font_name ?? input.font_family;
  if (font) opParams.fontFamily = font;
  if (input.tracking !== undefined) opParams.tracking = input.tracking;
  const fill = rgbFromInput(input);
  if (fill) opParams.fill = fill;
  return opParams;
}

const textSetSchema = z
  .object({
    target_ids: z
      .array(z.string())
      .min(1)
      .describe('MCP @mcp:id values of TextFrame items'),
    contents: z.string().optional().describe('New text (text_set_content)'),
    font_size: z.number().optional(),
    font_name: z.string().optional(),
    font_family: z.string().optional(),
    fill: rgbSchema.optional(),
    r: z.number().optional(),
    g: z.number().optional(),
    b: z.number().optional(),
    tracking: z.number().optional(),
    options: batchOptionsSchema,
  })
  .refine(
    (v) =>
      v.contents !== undefined ||
      v.font_size !== undefined ||
      v.font_name !== undefined ||
      v.font_family !== undefined ||
      v.fill !== undefined ||
      v.tracking !== undefined ||
      v.r !== undefined,
    { message: 'Provide contents and/or at least one style field' },
  );

export function register(server: McpServer): void {
  server.registerTool(
    'text_create',
    {
      title: 'Create Text (SOC)',
      description:
        'Create a point text frame via ops_text (text_create). Document-space x/y (Y down).',
      inputSchema: {
        contents: z.string().describe('Text contents'),
        id: z.string().optional().describe('Assign MCP id (generated if omitted)'),
        x: z.number().optional().describe('X in document space (default 0)'),
        y: z.number().optional().describe('Y in document space, Y down (default 0)'),
        layer: z.string().optional().describe('Target layer name'),
        name: z.string().optional().describe('Illustrator item name'),
        font_size: z.number().optional().describe('Size in pt (default 12)'),
        font_name: z.string().optional(),
        font_family: z.string().optional(),
        fill: rgbSchema.optional(),
        r: z.number().optional(),
        g: z.number().optional(),
        b: z.number().optional(),
        options: batchOptionsSchema,
      },
      annotations: TOOL_ANNOTATIONS.text_create,
    },
    async (params) => {
      const ops: SocOp[] = [
        { task: 'text_create', params: buildTextCreateParams(params) },
      ];
      return runSocBatch(ops, { options: params.options }, 'text_create');
    },
  );

  server.registerTool(
    'text_set',
    {
      title: 'Set Text (SOC)',
      description:
        'Update TextFrames by @mcp:id: text_set_content and/or text_set_style in one batch.',
      inputSchema: textSetSchema,
      annotations: TOOL_ANNOTATIONS.text_set,
    },
    async (params) => {
      const targets = { type: 'id', ids: params.target_ids };
      const ops: SocOp[] = [];

      if (params.contents !== undefined) {
        ops.push({
          task: 'text_set_content',
          targets,
          params: { contents: params.contents },
        });
      }

      const styleParams = buildTextStyleParams(params);
      if (Object.keys(styleParams).length > 0) {
        ops.push({ task: 'text_set_style', targets, params: styleParams });
      }

      return runSocBatch(ops, { options: params.options }, 'text_set');
    },
  );
}
