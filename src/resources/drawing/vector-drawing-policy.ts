export const VECTOR_DRAWING_POLICY_MARKDOWN = `# Vector drawing policy

## Hard rules

1. **Do not use external AI image generation** for logos, icons, UI shapes, diagrams, or layout primitives that must stay editable in Illustrator.
2. **Prefer MCP draw tools** (\`draw_*\`, \`build_from_recipe\`, atomic \`create_*\`) or \`execute_task\` \`element_create\` batches.
3. Assign stable \`@mcp:id\` via \`id\` on \`element_create\` when later ops reference items.
4. **Raster / photo**: use \`place_file\` for reference; use \`trace_selection\` when vector tracing is required.
5. Read \`illustrator://draw/drawing-decision-tree\` when unsure which tool to call.

## Anti-patterns

- Generating PNG/SVG via image models then placing without trace
- Hand-writing large \`execute_task\` JSON when \`draw_*\` or recipes exist
- Skipping \`get_drawing_guidance\` on multi-step illustration tasks

## Resources

- \`illustrator://draw/vector-drawing-policy\` (this document)
- \`illustrator://draw/drawing-decision-tree\`
- \`illustrator://draw/shape-recipe-book\`
- \`illustrator://draw/path-drawing-guide\`
- \`illustrator://draw/shape-drawing-examples\`
`;
