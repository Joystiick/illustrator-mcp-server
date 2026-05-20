export const DRAWING_DECISION_TREE_MARKDOWN = `# Drawing decision tree

| Intent | Start here | Then |
|--------|------------|------|
| Single primitive (rect, star, line) | \`draw_rectangle\`, \`draw_star\`, … | \`modify_shapes\`, \`order_shapes\` |
| Composite icon / badge | \`list_shape_recipes\` → \`build_from_recipe\` | \`capture_preview\` to verify |
| Custom path / SVG | \`path_import_svg\` or \`draw_path\` | \`path_boolean\`, \`offset_path\` |
| Photo / sketch reference | \`place_file\` | \`trace_selection\` |
| Procedural / algorithmic | \`execute_script\` + geometry libs | \`execute_task\` for batch asserts |
| Style copy | \`clone_style_from\` | — |
| Layout many items | \`draw_shape_batch\` or recipe \`icon_grid_3x3\` | \`group_shapes\`, \`align_distribute\` |

Always call \`get_drawing_guidance\` with \`intent\` when the task spans multiple steps.
`;
