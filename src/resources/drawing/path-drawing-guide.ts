export const PATH_DRAWING_GUIDE_MARKDOWN = `# Path drawing guide

## Point arrays

- \`draw_path\` / \`element_create\` type \`path\`: \`points\` as \`[[x,y], ...]\` in document space (Y down).
- Use \`smooth: true\`, \`handles\`, \`mirror\` for Bezier control (see SOC \`element_create\`).

## SVG import

1. \`path_import_svg\` with SVG path or file
2. Stash Geometry IR → \`element_create_multi_by_ref\`

## Boolean & offset

- \`path_boolean\` for union/subtract/intersect
- \`offset_path\` / \`simplify_path\` on selected or MCP-id targets

## Recipes vs raw ops

Prefer \`build_from_recipe\` for multi-step icons; use \`verify_recipe_batch\` offline to inspect ops.
`;
