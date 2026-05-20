# Third-Party Notices

This project (`illustrator-mcp-server`) is licensed under the MIT License. See [LICENSE](LICENSE).

The following third-party components are included or derived in this repository.

## jinkeda/Illustrator_MCP — SOC ExtendScript libraries (MIT)

The ExtendScript libraries under [`src/jsx/libraries/`](src/jsx/libraries/) implement the **SOC (Structured Operation Contract)** agent framework. They are derived from the MIT-licensed [jinkeda/Illustrator_MCP](https://github.com/jinkeda/Illustrator_MCP) project (upstream path: `illustrator_mcp/resources/scripts/`).

**Upstream:** https://github.com/jinkeda/Illustrator_MCP  
**License:** MIT (see [LICENSE.jinkeda-libraries](LICENSE.jinkeda-libraries))  
**Copyright:** Keda Jin and contributors to Illustrator_MCP

### Included files

All `.jsx` modules and `manifest.json` in `src/jsx/libraries/`, including but not limited to:

- `assets.jsx`, `auto_tag.jsx`, `checkpoint.jsx`, `contracts.jsx`, `curves.jsx`
- `field_eval.jsx`, `generative.jsx`, `geo_boolean.jsx`, `geo_ir.jsx`, `geometry.jsx`
- `grid_helper.jsx`, `heap.jsx`, `item_ref.jsx`, `layout.jsx`, `mcp_id.jsx`
- `op_schemas.jsx`, `ops_align.jsx`, `ops_compound.jsx`, `ops_core.jsx`, `ops_element.jsx`
- `ops_group.jsx`, `ops_journal.jsx`, `ops_layer.jsx`, `ops_measure.jsx`, `ops_style.jsx`, `ops_text.jsx`
- `polyfills.jsx`, `presets.jsx`, `selection.jsx`, `session.jsx`, `snapshot.jsx`
- `targets.jsx`, `task_executor.jsx`, `task_pipeline.jsx`, `test_soc.jsx`, `validate.jsx`
- `z_telemetry.jsx`, `manifest.json`

Modifications and integrations in this repository are Copyright (c) cyocun (IE3) under the project [LICENSE](LICENSE), subject to the MIT terms of the upstream work.
