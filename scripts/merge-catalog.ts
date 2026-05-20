/**
 * Merge tool-catalog/shards/*.json → tool-catalog/catalog.json
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SHARDS_DIR = join(ROOT, 'tool-catalog', 'shards');
const OUT = join(ROOT, 'tool-catalog', 'catalog.json');

interface CatalogFile {
  tools: Array<Record<string, unknown>>;
}

function main(): void {
  if (!existsSync(SHARDS_DIR)) {
    throw new Error(`Missing ${SHARDS_DIR}; run seed-catalog-500 first`);
  }
  const files = readdirSync(SHARDS_DIR)
    .filter((f) => f.startsWith('shard-') && f.endsWith('.json'))
    .sort();
  const tools: Array<Record<string, unknown>> = [];
  const seen = new Set<string>();
  for (const file of files) {
    const data = JSON.parse(readFileSync(join(SHARDS_DIR, file), 'utf8')) as CatalogFile;
    for (const t of data.tools) {
      const name = String(t.name);
      if (seen.has(name)) throw new Error(`Duplicate tool name: ${name} in ${file}`);
      seen.add(name);
      tools.push(t);
    }
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify({ version: '1.0.0', count: tools.length, tools }, null, 2), 'utf8');
  console.log(`Merged ${tools.length} tools → ${OUT}`);
}

main();
