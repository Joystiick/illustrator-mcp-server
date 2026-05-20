import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export function registerAgentPrompts(server: McpServer): void {
  server.registerPrompt(
    'agent-scripting-workflow',
    {
      description:
        'Run custom ExtendScript via execute_script with library includes, auto-tagging, and optional VLM preview cadence.',
      argsSchema: {
        goal: z.string().describe('What to build or change in Illustrator'),
        libraries: z
          .string()
          .optional()
          .describe('Comma-separated library names (default: geometry stack). Use list_libraries for catalog.'),
      },
    },
    (args) => {
      const libs = args.libraries
        ? `Requested libraries: ${args.libraries}`
        : 'Use default includes (polyfills, geometry, layout, validate, mcp_id) unless you need generative, session, or presets.';
      return {
        messages: [
          {
            role: 'user' as const,
            content: {
              type: 'text' as const,
              text: `Complete this goal in Adobe Illustrator using the **agent scripting** path.

## Goal
${args.goal}

## Workflow
1. Read \`get_document_info\` and confirm artboard/color mode.
2. Call \`list_libraries\` if you need extra includes (generative, session, presets, curves).
3. Write **execute_script** with:
   - \`includes\`: minimal set for the task
   - \`script\`: assign result to logic; return via \`__mcp_result\` pattern
   - \`auto_tag_ids: "delta"\` when creating many unnamed items
   - \`preview: true\` on the last step or every few steps for visual check
4. Prefer library helpers (\`rectXY\`, \`drawPathPoints\`, \`arrangeInGrid\`) over raw DOM when available.
5. Do **not** use execute_task for one-off custom algorithms — use scripting instead.

## Libraries
${libs}

## Resources
Read MCP resource \`agent-workflow-guide\` if unsure between scripting vs atomic vs SOC.

## Language
Respond in the user's language.`,
            },
          },
        ],
      };
    },
  );

  server.registerPrompt(
    'agent-soc-batch-workflow',
    {
      description:
        'Build and run execute_task batches (element_create, style_set_fill, align, assert_*) with declarative targets.',
      argsSchema: {
        goal: z.string().describe('Layout or edit goal to achieve with SOC ops'),
        layer: z.string().optional().describe('Default target layer name'),
      },
    },
    (args) => {
      const layerHint = args.layer
        ? `Default layer for creates: "${args.layer}".`
        : 'Pick or create a dedicated layer for new artwork.';
      return {
        messages: [
          {
            role: 'user' as const,
            content: {
              type: 'text' as const,
              text: `Complete this goal using **execute_task** SOC batches (not raw JSX unless stuck).

## Goal
${args.goal}

## Workflow
1. \`get_document_info\` + ${layerHint}
2. Plan ops from resource \`soc-op-reference\` (element_*, style_set_*, align_*, assert_*).
3. Use **execute_task** with an array of \`{ task, params, targets?, when?, unless? }\` items (see prompt/resource \`agent-soc-examples\` for guards).
4. Assign stable \`id\` on \`element_create\` when later ops reference items.
5. End batch with \`assert_exists\`, \`assert_count\`, or \`assert_z_order\` where helpful.
6. Use \`query_items\` to discover ids/names before targeting.
7. For many similar shapes, prefer \`element_create_batch\` or \`element_create_multi\` + Geometry IR.
8. Use atomic tools only for simple one-offs the user named explicitly.

## Examples
- Create rect + fill: \`element_create\` then \`style_set_fill\` with same targets
- Align row: \`align_horizontal\` with \`mode\` and optional \`key_object\`

## Resources
\`soc-op-reference\`, \`agent-workflow-guide\`

## Language
Respond in the user's language.`,
            },
          },
        ],
      };
    },
  );

  server.registerPrompt(
    'vlm-grounding-workflow',
    {
      description:
        'Visual grounding: capture_preview with labeled artboard PNG and DOM map for selection by annotation index.',
      argsSchema: {
        goal: z.string().describe('Visual edit or review goal'),
        artboard_index: z
          .number()
          .optional()
          .describe('Artboard index (default: active)'),
      },
    },
    (args) => {
      const ab =
        args.artboard_index !== undefined
          ? `artboard_index: ${args.artboard_index}`
          : 'active artboard';
      return {
        messages: [
          {
            role: 'user' as const,
            content: {
              type: 'text' as const,
              text: `Complete this goal using **visual grounding** (VLM-friendly previews).

## Goal
${args.goal}

## Workflow
1. \`get_document_info\` for dimensions and color mode.
2. Call **capture_preview** on ${ab} (scale 1–2, max_labels as needed).
3. Use the returned **annotated PNG** and \`dom_map\` / \`annotations\` to refer to items by **index** (#0, #1, …).
4. Map indices to \`@mcp:id\` or names via the preview payload before \`execute_task\` targets or \`select_objects\`.
5. After edits, **capture_preview** again (\`final_step\` on execute_script also triggers preview).
6. Prefer \`query_items\` + ids for precise targeting; use preview when layout/spatial judgment matters.

## Tips
- Spatial relations in dom_map: "left of", "below", "overlaps"
- If items lack ids, run execute_script with \`auto_tag_ids: "delta"\` then re-capture

## Language
Respond in the user's language.`,
            },
          },
        ],
      };
    },
  );
}
