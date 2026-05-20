import { getCatalogTools, inferManifestCategory, isStubTool } from '../../catalog/catalog-loader.js';

export function buildCatalogIndexMarkdown(options?: {
  category?: string;
  status?: 'stable' | 'stub' | 'preview' | 'all';
  offset?: number;
  limit?: number;
}): string {
  const offset = options?.offset ?? 0;
  const limit = options?.limit ?? 80;
  let tools = getCatalogTools();

  if (options?.category) {
    const cat = options.category.toLowerCase();
    tools = tools.filter((t) => inferManifestCategory(t) === cat || t.category === cat);
  }

  if (options?.status && options.status !== 'all') {
    tools = tools.filter((t) => {
      const stub = isStubTool(t);
      if (options.status === 'stub') return stub;
      if (options.status === 'stable') return !stub;
      return true;
    });
  }

  const total = tools.length;
  const page = tools.slice(offset, offset + limit);

  const byCategory = new Map<string, number>();
  for (const t of getCatalogTools()) {
    const c = inferManifestCategory(t);
    byCategory.set(c, (byCategory.get(c) ?? 0) + 1);
  }

  const stubCount = getCatalogTools().filter(isStubTool).length;

  const lines = [
    '# Tool catalog index',
    '',
    `Total catalog entries: **${getCatalogTools().length}** · stub (jsx placeholder): **${stubCount}**`,
    '',
    '## Counts by manifest category',
    '',
    '| Category | Count |',
    '|----------|------:|',
  ];
  for (const [cat, count] of [...byCategory.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    lines.push(`| ${cat} | ${count} |`);
  }

  lines.push(
    '',
    '## Page',
    '',
    `Showing ${page.length} tools (offset ${offset}, limit ${limit}, total ${total}).`,
    '',
    'Use MCP tool `list_tools_catalog` with `offset` / `limit` / `category` for JSON pagination.',
    'Use `search_tools` for keyword lookup. Set `ILLUSTRATOR_MCP_TOOL_TIER=full_stable` to hide jsx stubs when Stage A tier filter is enabled.',
    '',
    '| Name | Tier | Category | Impl | Status |',
    '|------|------|----------|------|--------|',
  );

  for (const t of page) {
    const status = isStubTool(t) ? 'stub' : (t.status ?? 'stable');
    lines.push(
      `| \`${t.name}\` | ${t.tier} | ${t.category} | ${t.impl} | ${status} |`,
    );
  }

  return lines.join('\n');
}
