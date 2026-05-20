/** Markdown guide: execute_script vs atomic tools vs execute_task. */

export const AGENT_WORKFLOW_GUIDE_MARKDOWN = `# Illustrator MCP agent workflows

## Three execution layers

| Layer | Tool(s) | Best for |
|-------|---------|----------|
| **Atomic** | \`create_rectangle\`, \`modify_object\`, \`get_selection\`, … (~63 tools) | One clear action, stable schemas, read-only inspection, print/web workflows |
| **Scripting** | \`execute_script\` | Loops, procedural art, custom JSX, library helpers (\`geometry\`, \`generative\`, \`layout\`) |
| **SOC batch** | \`execute_task\`, \`query_items\` | Many typed ops, declarative targets, guards, assertions, reproducible batches |

## When to use atomic tools

- The user names a concrete operation ("create a text frame", "export PDF").
- You need document/layer/color **read** data without writing JSX.
- A single MCP call should map 1:1 to user intent (preflight, align via \`align_objects\`, etc.).
- Prefer atomic tools for **first exploration** of an unfamiliar document.

## When to use execute_script

- Geometry not covered by a single SOC op (noise fields, Chaikin smoothing, custom IR in stash).
- Multi-step logic in one Illustrator round-trip (compute in script, then draw).
- Calling library exports: \`drawPathPoints\`, \`arrangeInGrid\`, \`stashPutIR\`, etc.
- Default \`includes\`: polyfills, geometry, layout, validate, mcp_id — extend via \`list_libraries\`.
- Use \`preview: true\` or \`final_step: true\` (or rely on cadence every 5 calls) for VLM checkpoints.
- Optional \`auto_tag_ids\`: delta | converge so new items get stable \`@mcp:id\` tags.

## When to use execute_task

- **Batch** creates + styles + aligns with shared targets.
- **Declarative targeting**: ids, layer, name, query, spatial (\`within\`, \`nearTo\`), guards (\`when\`, \`unless\`).
- **Validation**: chain \`element_create\` then \`assert_exists\` / \`assert_count\` / \`assert_z_order\`.
- **Compound** sequences: \`compound\` op with sub-ops and \`$prev\` token forwarding.
- Path pipeline: \`path_import_svg\` → stash IR → \`element_create_multi_by_ref\`.
- Boolean artwork: \`path_boolean\` after \`path_import_svg\` or path items on canvas.

## Suggested flow

1. \`get_document_info\` + \`set_workflow\` if print vs web matters.
2. Read state (\`get_selection\`, \`query_items\`, or \`capture_preview\` for visual grounding).
3. **Write**: atomic for one-offs; \`execute_task\` for structured batches; \`execute_script\` for algorithms.
4. Verify with \`assert_*\` ops or atomic reads; \`capture_preview\` when layout is visual.

## Drawing layer (vector-first)

| Need | Tool | Resource |
|------|------|----------|
| Route intent | \`get_drawing_guidance\` | \`illustrator://draw/vector-drawing-policy\` |
| Pick tool | \`list_drawing_tools\` | \`illustrator://draw/drawing-decision-tree\` |
| Primitives | \`draw_rectangle\`, \`draw_star\`, … | \`illustrator://draw/shape-drawing-examples\` |
| Composite icons | \`build_from_recipe\` | \`illustrator://draw/shape-recipe-book\` |
| Paths / SVG | \`draw_path\`, \`path_import_svg\` | \`illustrator://draw/path-drawing-guide\` |
| Trace raster | \`trace_selection\`, \`place_file\` | policy + path guide |

Prompts: \`vector-drawing-workflow\`, \`shape-recipe-workflow\`.

## Related resources

- \`extendscript-libraries\` — manifest catalog
- \`soc-op-reference\` — execute_task op names
- Prompts: \`agent-scripting-workflow\`, \`agent-soc-batch-workflow\`, \`vlm-grounding-workflow\`, \`agent-soc-examples\`
- Resource: \`agent-soc-examples\` — \`when\` / \`unless\` guard copy-paste patterns
`;
