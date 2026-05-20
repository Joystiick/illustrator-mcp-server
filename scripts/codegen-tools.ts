/**
 * Generate src/tools/generated/* from tool-catalog/catalog.json
 * Run: npx tsx scripts/codegen-tools.ts [--id=tool_name]
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, unlinkSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const CATALOG_PATH = join(ROOT, 'tool-catalog', 'catalog.json');
const OUT_DIR = join(ROOT, 'src', 'tools', 'generated');
const MANIFEST_PATH = join(OUT_DIR, 'catalog-manifest.json');

type Tier = 'minimal' | 'standard' | 'full';
type Impl = 'soc' | 'recipe' | 'delegate' | 'jsx';
type CatalogStatus = 'stable' | 'stub' | 'preview';

interface CatalogEntry {
  id: string;
  name: string;
  tier: Tier;
  category: string;
  impl: Impl;
  status?: CatalogStatus;
  description: string;
  soc_task?: string;
  default_params?: Record<string, unknown>;
  recipe_id?: string;
  delegate?: string;
  jsx_template?: string;
}

const TIER_ORDER: Record<Tier, number> = { minimal: 0, standard: 1, full: 2 };

function escapeStr(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function effectiveStatus(entry: CatalogEntry): CatalogStatus {
  if (entry.status) return entry.status;
  if (entry.impl === 'jsx') return 'stub';
  return 'stable';
}

function toolDescription(entry: CatalogEntry): string {
  const status = effectiveStatus(entry);
  const desc = entry.description;
  if (status === 'stub' && !desc.startsWith('[STUB]')) return `[STUB] ${desc}`;
  if (status === 'preview' && !desc.startsWith('[PREVIEW]')) return `[PREVIEW] ${desc}`;
  return desc;
}

function generateSocTool(entry: CatalogEntry): string {
  const desc = toolDescription(entry);
  const defaultParams = entry.default_params
    ? `const DEFAULT_PARAMS = ${JSON.stringify(entry.default_params)} as Record<string, unknown>;\n\n`
    : '';
  const mergeParams = entry.default_params
    ? `const merged = { ...DEFAULT_PARAMS, ...(params as Record<string, unknown>) };\n      return runSocOp('${entry.soc_task}', merged, targets, { operation: '${entry.name}' });`
    : `return runSocOp('${entry.soc_task}', params as Record<string, unknown>, targets, { operation: '${entry.name}' });`;

  return `import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from '../draw/soc-bridge.js';

${defaultParams}const DESCRIPTION = '${escapeStr(desc)}';

export function register(server: McpServer): void {
  server.registerTool(
    '${entry.name}',
    {
      title: '${entry.name}',
      description: DESCRIPTION,
      inputSchema: {
        params: z.record(z.string(), z.unknown()).optional().describe('SOC params merged with defaults'),
        targets: z.record(z.string(), z.unknown()).optional().describe('Declarative targets'),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ params, targets }) => {
      ${mergeParams}
    },
  );
}
`;
}

function generateRecipeTool(entry: CatalogEntry): string {
  const desc = toolDescription(entry);
  const recipeId = entry.recipe_id ?? entry.name.replace(/^recipe_build_/, '');
  return `import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { expandRecipe } from '../drawing/recipe-expand.js';
import { runSocBatch } from '../agent/shared.js';

const DESCRIPTION = '${escapeStr(desc)}';

export function register(server: McpServer): void {
  server.registerTool(
    '${entry.name}',
    {
      title: '${entry.name}',
      description: DESCRIPTION,
      inputSchema: {
        overrides: z.record(z.string(), z.unknown()).optional(),
        layer: z.string().optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ overrides, layer }) => {
      const { ops } = expandRecipe('${recipeId}', overrides, { layer });
      return runSocBatch(ops, {}, '${entry.name}');
    },
  );
}
`;
}

function generateDelegateTool(entry: CatalogEntry): string {
  return `/** @generated delegate — registered by hand-written tool \`${entry.delegate}\`; no-op stub for catalog tier filtering */
export function register(): void {
  /* delegate: ${entry.delegate} */
}
`;
}

function generateJsxTool(entry: CatalogEntry): string {
  const desc = toolDescription(entry);
  return `import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { runSocOp } from '../draw/soc-bridge.js';

const DESCRIPTION = '${escapeStr(desc)}';

export function register(server: McpServer): void {
  server.registerTool(
    '${entry.name}',
    {
      title: '${entry.name}',
      description: DESCRIPTION,
      inputSchema: {
        params: z.record(z.string(), z.unknown()).optional().describe('Merged into element_create'),
        targets: z.record(z.string(), z.unknown()).optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async ({ params, targets }) => {
      const opParams = { type: 'rect', x: 0, y: 0, width: 24, height: 24, ...(params ?? {}) };
      return runSocOp('element_create', opParams, targets ?? { type: 'document' }, { operation: '${entry.name}' });
    },
  );
}
`;
}

function catalogEntryForGenerated(e: CatalogEntry) {
  return {
    id: e.id,
    name: e.name,
    tier: e.tier,
    category: e.category,
    impl: e.impl,
    status: effectiveStatus(e),
    description: e.description,
    delegate: e.delegate,
  };
}

function generateRegistry(entries: CatalogEntry[]): string {
  const registerable = entries.filter((e) => e.impl !== 'delegate');

  const imports = registerable
    .map((e) => `import { register as register_${e.id.replace(/[^a-zA-Z0-9]/g, '_')} } from './${e.name}.js';`)
    .join('\n');

  const registrationLines = registerable.map((e) => {
    const fn = `register_${e.id.replace(/[^a-zA-Z0-9]/g, '_')}`;
    const status = effectiveStatus(e);
    const statusGuard =
      status === 'stub'
        ? `(tier !== 'full_stable' || includeStubTools())`
        : 'true';
    return `  if (TIER_ORDER['${e.tier}'] <= catalogMaxTier(tier) && ${statusGuard}) { ${fn}(server); count++; }`;
  });

  return `/** @generated — do not edit by hand */
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

export type ToolTier = 'minimal' | 'standard' | 'full' | 'full_stable';
export type CatalogStatus = 'stable' | 'stub' | 'preview';

const TIER_ORDER: Record<'minimal' | 'standard' | 'full', number> = { minimal: 0, standard: 1, full: 2 };

export const GENERATED_CATALOG = ${JSON.stringify(
    entries.map(catalogEntryForGenerated),
    null,
    2,
  )} as const;

function catalogMaxTier(tier: ToolTier): number {
  return tier === 'full_stable' ? TIER_ORDER.full : TIER_ORDER[tier as keyof typeof TIER_ORDER];
}

function includeStubTools(): boolean {
  return process.env.ILLUSTRATOR_MCP_INCLUDE_STUBS === '1';
}

function passesStatusFilter(entry: (typeof GENERATED_CATALOG)[number], tier: ToolTier): boolean {
  if (tier !== 'full_stable') return true;
  if (entry.status !== 'stub') return true;
  return includeStubTools();
}

${imports}

export function registerGeneratedTools(server: McpServer, tier: ToolTier = 'standard'): number {
  let count = 0;
${registrationLines.join('\n')}
  return count;
}

export function getCatalogEntries(tier: ToolTier = 'full') {
  const maxTier = catalogMaxTier(tier);
  return GENERATED_CATALOG.filter(
    (e) => TIER_ORDER[e.tier as keyof typeof TIER_ORDER] <= maxTier && passesStatusFilter(e, tier),
  );
}
`;
}

function main(): void {
  const filterId = process.argv.find((a) => a.startsWith('--id='))?.slice(5);
  if (!existsSync(CATALOG_PATH)) {
    throw new Error(`Missing ${CATALOG_PATH}; run catalog:merge first`);
  }
  const catalog = JSON.parse(readFileSync(CATALOG_PATH, 'utf8')) as { tools: CatalogEntry[] };
  let entries = catalog.tools;
  if (filterId) entries = entries.filter((e) => e.id === filterId || e.name === filterId);
  mkdirSync(OUT_DIR, { recursive: true });

  for (const entry of entries) {
    let content: string;
    switch (entry.impl) {
      case 'soc':
        content = generateSocTool(entry);
        break;
      case 'recipe':
        content = generateRecipeTool(entry);
        break;
      case 'delegate':
        content = generateDelegateTool(entry);
        break;
      case 'jsx':
        content = generateJsxTool(entry);
        break;
      default:
        throw new Error(`Unknown impl: ${(entry as CatalogEntry).impl}`);
    }
    const outPath = join(OUT_DIR, `${entry.name}.ts`);
    writeFileSync(outPath, content, 'utf8');
  }

  if (!filterId) {
    writeFileSync(join(OUT_DIR, 'registry.ts'), generateRegistry(catalog.tools), 'utf8');
    writeFileSync(
      MANIFEST_PATH,
      JSON.stringify({ count: catalog.tools.length, tools: catalog.tools.map((t) => t.name) }, null, 2),
      'utf8',
    );
    const existing = readdirSync(OUT_DIR).filter((f) => f.endsWith('.ts') && f !== 'registry.ts');
    const wanted = new Set(catalog.tools.map((t) => `${t.name}.ts`));
    for (const f of existing) {
      if (!wanted.has(f)) unlinkSync(join(OUT_DIR, f));
    }
    console.log(`Generated ${catalog.tools.length} tools in ${OUT_DIR}`);
  } else {
    console.log(`Generated ${entries.length} tool(s)`);
  }
}

main();
