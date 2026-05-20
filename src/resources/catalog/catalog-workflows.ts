import { listWorkflowIds, loadWorkflow } from '../../catalog/catalog-loader.js';

export function buildCatalogWorkflowsMarkdown(): string {
  const ids = listWorkflowIds();
  const lines = [
    '# Catalog workflows',
    '',
    'Decision trees and workflow packs for common design tasks. Use `list_workflows`, `get_workflow`, and `run_workflow` tools.',
    '',
    '## When to use what',
    '',
    '### Logo / brand mark',
    '',
    '1. `get_drawing_guidance` with intent `photo` or `trace`',
    '2. Workflow `logo_from_sketch` — place → trace → simplify → boolean → fill',
    '3. Resources: `illustrator://draw/path-drawing-guide`, `illustrator://draw/shape-recipe-book` (logo_* recipes)',
    '4. Avoid: `text_set_*` / `fill_set_*` jsx stubs (24×24 rect placeholders until Stage C)',
    '',
    '### Icon / UI glyph',
    '',
    '1. `list_shape_recipes` → `build_from_recipe` (e.g. `icon_home`, `checkmark`)',
    '2. `draw_star`, `draw_polygon`, `path_boolean` for custom geometry',
    '3. Resource: `illustrator://draw/shape-recipe-book`',
    '',
    '### Print / prepress',
    '',
    '1. `preflight_check`, `export_pdf`, `get_overprint_info`',
    '2. Recipes: `print_label_rect`, `print_sticker`, `qr_placeholder`',
    '3. Resource: `illustrator://draw/illustrator-limits` (feasibility matrix)',
    '',
    '## Registered workflow packs',
    '',
  ];

  if (ids.length === 0) {
    lines.push('_No workflow YAML files in `tool-catalog/workflows/`._');
  } else {
    lines.push('| ID | Title | Steps |', '|----|-------|------:|');
    for (const id of ids) {
      try {
        const wf = loadWorkflow(id);
        lines.push(`| \`${wf.id}\` | ${wf.title} | ${wf.steps.length} |`);
      } catch {
        lines.push(`| \`${id}\` | _(parse error)_ | — |`);
      }
    }
  }

  lines.push(
    '',
    '## Discovery tools',
    '',
    '- `list_tools_catalog` — paginated catalog for current tier',
    '- `suggest_next_tool` — follow-up tools after your last call',
    '- `search_tools` — keyword search',
    '',
    '## URI',
    '',
    '`illustrator://catalog/workflows`',
  );

  return lines.join('\n');
}
