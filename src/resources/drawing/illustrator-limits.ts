export const ILLUSTRATOR_LIMITS_MARKDOWN = `# Illustrator API limits (ExtendScript / MCP)

Use this matrix before promising features to agents or users. Prefer SOC tools and documented MCP wrappers when available.

## Not reliably automatable via MCP today

| Area | Limit | Workaround |
|------|--------|------------|
| **Mesh** | Envelope meshes and gradient meshes are not exposed as stable SOC/JSX paths | Build with paths + blends; place reference art |
| **Live Paint** | Live Paint groups need UI-heavy workflows | Expand appearance manually, or use boolean path ops |
| **3D effects** | Classic 3D (Extrude & Bevel, Revolve) varies by Illustrator version | Flatten to symbols or use isometric path recipes |
| **Brush libraries** | Applying third-party brush libraries depends on local .ai files | Load brushes in Illustrator first; use stroke styles via \`style_set_stroke\` |
| **Puppet Warp / Warp** | Limited ExtendScript surface | Raster place + trace, or manual warp |
| **Variable fonts** | Axis control is inconsistent | Outline text (\`convert_to_outlines\`) for final art |

## Partial / preview (catalog \`status: stub\`)

Tools named \`text_set_*\`, \`fill_set_*\`, \`transform_*\`, \`path_op_*\`, \`read_get_*\`, \`export_preset_*\`, \`effect_apply_*\`, \`artboard_*\` may still draw a **24×24 placeholder rect** until Stage C implementations land. Use tier \`full_stable\` (default recommendation) or set \`ILLUSTRATOR_MCP_INCLUDE_STUBS=1\` only when experimenting.

## Stable alternatives

| Intent | Prefer |
|--------|--------|
| Text styling | \`text_create\`, \`text_set\`, \`draw_text\`, SOC \`text_set_style\` / \`text_set_content\` |
| Fills / strokes | \`style_set_fill\`, \`style_set_stroke\`, \`apply_style_batch\`, \`draw_*\` |
| Layout | \`align_soc\`, \`distribute_soc\`, catalog \`soc_align_*\` |
| Icons / UI chrome | \`build_from_recipe\`, \`recipe_build_*\` (stable), \`execute_task\` |
| Export | \`export\`, \`export_pdf\`, \`export_document\` |
| Discovery | \`list_tools_catalog\`, \`get_drawing_guidance\`, \`illustrator://draw/shape-recipe-book\` |

## Tier guidance

- \`ILLUSTRATOR_MCP_TOOL_TIER=full_stable\` — all catalog tiers up to \`full\`, **excluding** \`status: stub\` tools unless \`ILLUSTRATOR_MCP_INCLUDE_STUBS=1\`.
- \`full\` — includes stub micro-tools (misleading names until Stage C).
- \`standard\` / \`minimal\` — smaller hand-picked + generated subsets.

## Resources

- \`illustrator://draw/illustrator-limits\` (this document)
- \`illustrator://draw/vector-drawing-policy\`
- \`illustrator://draw/drawing-decision-tree\`
`;
