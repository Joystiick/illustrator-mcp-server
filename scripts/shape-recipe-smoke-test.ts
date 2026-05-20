/**
 * Offline smoke test for shape recipes (no Illustrator required).
 * Usage: npx tsx scripts/shape-recipe-smoke-test.ts
 */
import { expandRecipe, listRecipeIds } from '../src/tools/drawing/recipe-expand.js';

function main(): void {
  const ids = listRecipeIds();
  console.log(`Recipes found: ${ids.length}`);
  let failed = 0;
  for (const id of ids) {
    try {
      const { ops } = expandRecipe(id, {});
      console.log(`  OK ${id} (${ops.length} ops)`);
    } catch (err) {
      failed++;
      console.error(`  FAIL ${id}:`, err instanceof Error ? err.message : err);
    }
  }
  if (failed > 0) {
    process.exit(1);
  }
  console.log('All recipes expanded successfully.');
}

main();
