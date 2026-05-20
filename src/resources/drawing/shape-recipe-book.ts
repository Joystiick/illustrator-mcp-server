import { listRecipeIds, loadRecipe, summarizeRecipe } from '../../tools/drawing/recipe-expand.js';

export function buildShapeRecipeBookMarkdown(): string {
  const ids = listRecipeIds();
  const lines = [
    '# Shape recipe book',
    '',
    `Total recipes: ${ids.length}. Use \`list_shape_recipes\` / \`get_shape_recipe\` tools for JSON.`,
    '',
    '| Recipe ID | Title | Params |',
    '|-----------|-------|--------|',
  ];
  for (const id of ids) {
    const recipe = loadRecipe(id);
    const summary = summarizeRecipe(recipe);
    const paramKeys = Object.keys(summary.params).join(', ') || '—';
    lines.push(`| \`${summary.id}\` | ${summary.title} | ${paramKeys} |`);
  }
  lines.push('', '## Usage', '', '1. `list_shape_recipes`', '2. `get_shape_recipe` with `recipe_id`', '3. `build_from_recipe` with overrides');
  return lines.join('\n');
}
