/**
 * Create stub recipe JSON for any recipe_build_* in catalog missing from src/recipes/shapes/
 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const CATALOG = join(ROOT, 'tool-catalog', 'catalog.json');
const RECIPES = join(ROOT, 'src', 'recipes', 'shapes');

function main(): void {
  const catalog = JSON.parse(readFileSync(CATALOG, 'utf8')) as {
    tools: Array<{ name: string; recipe_id?: string; impl: string }>;
  };
  const existing = new Set(
    existsSync(RECIPES)
      ? readdirSync(RECIPES)
          .filter((f) => f.endsWith('.json'))
          .map((f) => f.replace(/\.json$/, ''))
      : [],
  );
  let created = 0;
  for (const t of catalog.tools) {
    if (t.impl !== 'recipe') continue;
    const id = t.recipe_id ?? t.name.replace(/^recipe_build_/, '');
    if (existing.has(id)) continue;
    const title = id.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const recipe = {
      id,
      title,
      description: `Stub recipe for ${t.name}; customize ops as needed.`,
      params: {
        size: { type: 'number', default: 48, description: 'Default size in points' },
      },
      ops: [
        {
          task: 'element_create',
          params: {
            type: 'rect',
            id,
            x: 0,
            y: 0,
            width: '{{size}}',
            height: '{{size}}',
            fill: '#336699',
          },
        },
        { task: 'assert_exists', params: {}, targets: { ids: [id] } },
      ],
    };
    writeFileSync(join(RECIPES, `${id}.json`), JSON.stringify(recipe, null, 2), 'utf8');
    existing.add(id);
    created++;
  }
  console.log(`Created ${created} stub recipes (${existing.size} total)`);
}

main();
