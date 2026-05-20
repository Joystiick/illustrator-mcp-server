export const SHAPE_DRAWING_EXAMPLES_MARKDOWN = `# Shape drawing examples (execute_task)

## Star primitive

\`\`\`json
{
  "ops": [
    {
      "task": "element_create",
      "params": { "type": "star", "id": "hero-star", "x": 200, "y": 200, "outerRadius": 48, "innerRadius": 22, "numPoints": 5 },
      "targets": { "type": "document" }
    }
  ]
}
\`\`\`

## Rect + fill

\`\`\`json
{
  "ops": [
    { "task": "element_create", "params": { "type": "rect", "id": "card", "x": 100, "y": 100, "width": 200, "height": 120 }, "targets": { "type": "document" } },
    { "task": "style_set_fill", "params": { "fill": { "r": 30, "g": 144, "b": 255 } }, "targets": { "type": "id", "ids": ["card"] } }
  ]
}
\`\`\`

## Badge recipe

Use \`build_from_recipe\` with \`recipe_id: "badge"\` and overrides \`{ "label": "SALE" }\`.

## Boolean icon

\`path_import_svg\` → \`path_boolean\` op \`subtract\` on overlapping paths.

See also \`illustrator://agent/agent-soc-examples\`.
`;
