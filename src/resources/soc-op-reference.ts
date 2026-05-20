/** Markdown summary of execute_task SOC operations (from contracts.jsx). */

export const SOC_OP_REFERENCE_MARKDOWN = `# SOC operation reference (execute_task)

Each batch item is \`{ task: "<op_name>", params: { ... }, targets?: { ... }, when?: { ... }, unless?: { ... } }\`.
Targets use declarative selectors (ids, layer, query, spatial filters). Optional \`when\` / \`unless\` filter resolved items per property (see [AGENT_FRAMEWORK.md](../../AGENT_FRAMEWORK.md) and resource \`agent-soc-examples\`). See \`query_items\` for discovery.

## Element (\`ops_element\`)

| Task | Purpose |
|------|---------|
| \`element_create\` | Create rect, ellipse, line, path, polyline, polygon, star, roundedRect, text |
| \`element_modify\` | Move, resize, rotate, scale, rename existing targets |
| \`element_delete\` | Delete targeted items |
| \`element_create_multi\` | Create many paths from Geometry IR (\`geometry\` multi object) |
| \`element_create_multi_by_ref\` | Like multi; \`irKey\` resolves geometry from session stash |
| \`element_create_batch\` | Template or item list batch create |
| \`element_replace\` | Replace target shape in place (optional \`inheritPosition\`) |

**element_create** — required: \`type\`. Common optional: \`id\`, \`x\`, \`y\`, \`width\`, \`height\`, \`layer\`, \`name\`, \`fill\`, \`stroke\`, \`points\`, \`geometry\`, \`text\`, \`fontSize\`, \`smooth\`, \`handles\`, \`mirror\`.

## Layer (\`ops_layer\`)

| Task | Purpose |
|------|---------|
| \`layer_create\` | Create layer |
| \`layer_activate\` | Set active layer |
| \`layer_lock\` | Lock/unlock layer |
| \`layer_visible\` | Show/hide layer |
| \`layer_delete\` | Remove layer |
| \`layer_list\` | List layers |

## Style (\`ops_style\`)

| Task | Purpose |
|------|---------|
| \`style_set_fill\` | Apply fill color/gradient to targets |
| \`style_set_stroke\` | Apply stroke |
| \`style_set_opacity\` | Set opacity |
| \`style_remove_fill\` | Remove fill |
| \`style_remove_stroke\` | Remove stroke |
| \`style_snapshot\` | Capture style from a reference item |
| \`style_clone\` | Clone style onto targets |
| \`style_set_gradient\` | Apply gradient fill |

## Group & z-order (\`ops_group\`)

| Task | Purpose |
|------|---------|
| \`group_create\` | Group targets |
| \`group_ungroup\` | Ungroup |
| \`clip_create\` | Clipping mask |
| \`zorder_front\` | Bring to front |
| \`zorder_back\` | Send to back |
| \`zorder_forward\` | Bring forward |
| \`zorder_backward\` | Send backward |

## Text (\`ops_text\`)

| Task | Purpose |
|------|---------|
| \`text_create\` | Create text frame |
| \`text_set_content\` | Change contents |
| \`text_set_style\` | Font, size, alignment |

## Align & distribute (\`ops_align\`)

| Task | Purpose |
|------|---------|
| \`align_horizontal\` | Align left/center/right (optional \`key_object\`) |
| \`align_vertical\` | Align top/center/bottom |
| \`distribute_horizontal\` | Even horizontal spacing |
| \`distribute_vertical\` | Even vertical spacing |

## Measure & assert (\`ops_measure\`)

| Task | Purpose |
|------|---------|
| \`assert_count\` | Assert item count (per layer or document) |
| \`assert_bounds\` | Assert bounding box |
| \`assert_exists\` | Assert targets resolve |
| \`assert_style\` | Assert fill/stroke/opacity |
| \`assert_text\` | Assert text properties |
| \`assert_alignment\` | Assert alignment to reference |
| \`assert_z_order\` | Assert stacking order by id |
| \`assert_layer_order\` | Assert layer order |
| \`measure_bounds\` | Read bounds of targets |
| \`snapshot_structure\` | Structural snapshot |
| \`hash_structure\` | Hash document structure |

## Meta

| Task | Purpose |
|------|---------|
| \`compound\` | Run sub-op sequence with \`$prev\` / \`$prevAll\` id forwarding |
| \`path_boolean\` | Unite / subtract / intersect paths (Node pre-process + reconstruct) |

Use \`execute_task\` with \`includes\` defaulting to the full SOC stack. Pair creates with \`assert_*\` ops to verify batches.
`;
