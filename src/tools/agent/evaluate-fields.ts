import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { FIELD_EVAL_INCLUDES } from '../../agent/library-loader.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { batchOptionsSchema, runAgentJsx, targetSelectorSchema } from './shared.js';

const fieldDescriptorSchema = z
  .object({
    $field: z.string(),
  })
  .passthrough();

const defaultFields = {
  index_ratio: { $field: 'index_ratio' },
  position: { $field: 'position' },
};

const EVALUATE_FIELDS_JSX = `
var params = readParamsFile(PARAMS_PATH);
var doc = app.activeDocument;
var targetSpec = params.targets || { type: "selection" };
var items = collectTargets(doc, targetSpec);
var fieldDescriptors = params.fields || params._defaultFields;
var results = [];
for (var i = 0; i < items.length; i++) {
  var entry = items[i];
  var item = entry.item || entry;
  var resolved = resolveFields(fieldDescriptors, item, i, items.length, { doc: doc });
  results.push({
    index: i,
    id: entry.id || (entry.itemRef && entry.itemRef.mcpId) || "",
    values: resolved
  });
}
writeResultFile(RESULT_PATH, internalOk({ count: results.length, results: results }, "evaluate_fields"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'evaluate_fields',
    {
      title: 'Evaluate Fields',
      description:
        'Evaluate field_eval descriptors (index_ratio, position, noise) per target for parametric SOC workflows.',
      inputSchema: {
        targets: targetSelectorSchema
          .optional()
          .describe('Targets to evaluate (default: selection)'),
        fields: z
          .record(z.string(), fieldDescriptorSchema)
          .optional()
          .describe('Field descriptors keyed by output name'),
        options: batchOptionsSchema,
      },
      annotations: TOOL_ANNOTATIONS.evaluate_fields,
    },
    async (params) => {
      const parsed = z
        .object({
          targets: targetSelectorSchema.optional(),
          fields: z.record(z.string(), fieldDescriptorSchema).optional(),
          options: batchOptionsSchema,
        })
        .parse(params);

      return runAgentJsx(
        EVALUATE_FIELDS_JSX,
        {
          targets: parsed.targets ?? { type: 'selection' },
          fields: parsed.fields,
          _defaultFields: defaultFields,
          options: parsed.options,
        },
        {
          libraries: [...FIELD_EVAL_INCLUDES],
          operation: 'evaluate_fields',
          activate: false,
        },
      );
    },
  );
}
