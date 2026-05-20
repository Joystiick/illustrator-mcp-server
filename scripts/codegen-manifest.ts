/**
 * Merge hand-written manifest tools + tool-catalog/catalog.json into manifest.json tools[].
 * Run: npx tsx scripts/codegen-manifest.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const MANIFEST_PATH = join(ROOT, 'manifest.json');
const CATALOG_PATH = join(ROOT, 'tool-catalog', 'catalog.json');

type ManifestTool = { name: string; description: string; category?: string };

interface CatalogEntry {
  name: string;
  description: string;
  impl: string;
  category: string;
  delegate?: string;
}

function inferCategory(entry: CatalogEntry): string {
  if (entry.impl === 'recipe') return 'recipe';
  if (entry.impl === 'soc') return 'soc';
  if (entry.impl === 'jsx') {
    if (['text', 'style', 'transform', 'path', 'export', 'effect', 'read'].includes(entry.category)) {
      return entry.category;
    }
    return 'drawing';
  }
  if (entry.impl === 'delegate') return 'legacy';
  return 'meta';
}

const META_TOOLS: ManifestTool[] = [
  { name: 'list_tools_catalog', description: 'Paginated list of catalog tools (tier-aware)', category: 'meta' },
  { name: 'search_tools', description: 'Search catalog tools by keyword', category: 'meta' },
  { name: 'get_tool_schema', description: 'Catalog metadata for one tool by name', category: 'meta' },
  { name: 'suggest_next_tool', description: 'Rank follow-up tools and resource URIs', category: 'meta' },
  { name: 'list_workflows', description: 'List workflow pack ids from tool-catalog/workflows', category: 'meta' },
  { name: 'get_workflow', description: 'Workflow steps as ordered tool sequence', category: 'meta' },
  { name: 'run_workflow', description: 'Expand workflow YAML; run SOC steps via execute_task batch', category: 'meta' },
];

function main(): void {
  const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')) as {
    version: string;
    tools: ManifestTool[];
    [key: string]: unknown;
  };
  const catalog = JSON.parse(readFileSync(CATALOG_PATH, 'utf8')) as { tools: CatalogEntry[] };

  const byName = new Map<string, ManifestTool>();
  for (const t of manifest.tools) {
    byName.set(t.name, { ...t, category: t.category ?? 'legacy' });
  }

  const handWrittenNames = new Set(manifest.tools.map((t) => t.name));

  for (const entry of catalog.tools) {
    if (entry.impl === 'delegate' && handWrittenNames.has(entry.name)) continue;
    if (byName.has(entry.name)) continue;
    byName.set(entry.name, {
      name: entry.name,
      description: entry.description,
      category: inferCategory(entry),
    });
  }

  for (const meta of META_TOOLS) {
    byName.set(meta.name, meta);
  }

  manifest.version = '2.3.0';
  manifest.tools = [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));

  writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.error(`manifest.json: ${manifest.tools.length} tools (version ${manifest.version})`);
}

main();
