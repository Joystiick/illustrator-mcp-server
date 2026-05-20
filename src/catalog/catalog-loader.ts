import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..', '..');
export const CATALOG_JSON_PATH = join(ROOT, 'tool-catalog', 'catalog.json');
export const WORKFLOWS_DIR = join(ROOT, 'tool-catalog', 'workflows');

export type CatalogImpl = 'soc' | 'recipe' | 'delegate' | 'jsx';
export type CatalogStatus = 'stable' | 'preview' | 'stub';

export interface CatalogToolEntry {
  id: string;
  name: string;
  tier: string;
  category: string;
  impl: CatalogImpl;
  description: string;
  status?: CatalogStatus;
  delegate?: string;
  soc_task?: string;
  recipe_id?: string;
}

export interface CatalogFile {
  version: string;
  count: number;
  tools: CatalogToolEntry[];
}

let cachedCatalog: CatalogFile | null = null;

export function loadCatalogFile(): CatalogFile {
  if (cachedCatalog) return cachedCatalog;
  const raw = readFileSync(CATALOG_JSON_PATH, 'utf8');
  cachedCatalog = JSON.parse(raw) as CatalogFile;
  return cachedCatalog;
}

export function getCatalogTools(): CatalogToolEntry[] {
  return loadCatalogFile().tools;
}

export function isStubTool(entry: CatalogToolEntry): boolean {
  if (entry.status === 'stub') return true;
  if (entry.status === 'stable' || entry.status === 'preview') return false;
  return entry.impl === 'jsx';
}

export function inferManifestCategory(entry: CatalogToolEntry): string {
  if (entry.impl === 'recipe') return 'recipe';
  if (entry.impl === 'soc') return 'soc';
  if (entry.category === 'guidance' || entry.name.startsWith('list_') || entry.name.startsWith('search_')) {
    return 'meta';
  }
  if (entry.impl === 'jsx') {
    const cat = entry.category;
    if (cat === 'text' || cat === 'style' || cat === 'transform' || cat === 'path') return cat;
    if (cat === 'export' || cat === 'effect') return cat;
    return 'drawing';
  }
  if (entry.impl === 'delegate') return 'legacy';
  return entry.category || 'meta';
}

export interface WorkflowStep {
  tool?: string;
  soc?: { task: string; params?: Record<string, unknown>; targets?: Record<string, unknown> };
  description?: string;
  params?: Record<string, unknown>;
}

export interface WorkflowDefinition {
  id: string;
  title: string;
  description: string;
  parameters?: Array<{ name: string; required?: boolean; description?: string }>;
  steps: WorkflowStep[];
}

const YAML_LIST_KEYS = new Set(['steps', 'parameters']);

function parseSimpleYaml(text: string): WorkflowDefinition {
  const lines = text.split(/\r?\n/);
  const root: Record<string, unknown> = {};
  const stack: Array<{ indent: number; obj: Record<string, unknown> | unknown[] }> = [
    { indent: -1, obj: root },
  ];

  function currentContainer(): Record<string, unknown> | unknown[] {
    return stack[stack.length - 1]!.obj;
  }

  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const indent = line.search(/\S/);
    const trimmed = line.trim();
    while (stack.length > 1 && indent <= stack[stack.length - 1]!.indent) stack.pop();

    if (trimmed.startsWith('- ')) {
      const parent = currentContainer();
      if (!Array.isArray(parent)) throw new Error('YAML list outside array context');
      const itemText = trimmed.slice(2).trim();
      if (itemText.includes(':')) {
        const colon = itemText.indexOf(':');
        const key = itemText.slice(0, colon).trim();
        const rest = itemText.slice(colon + 1).trim();
        const item: Record<string, unknown> = {};
        if (rest) item[key] = parseScalar(rest);
        parent.push(item);
        stack.push({ indent, obj: item });
      } else {
        parent.push(parseScalar(itemText));
      }
      continue;
    }

    const colon = trimmed.indexOf(':');
    if (colon < 0) continue;
    const key = trimmed.slice(0, colon).trim();
    const rest = trimmed.slice(colon + 1).trim();
    const container = currentContainer();
    if (!rest) {
      const child: Record<string, unknown> | unknown[] = YAML_LIST_KEYS.has(key) ? [] : {};
      if (Array.isArray(container)) {
        const last = container[container.length - 1];
        if (typeof last !== 'object' || last === null || Array.isArray(last)) {
          throw new Error(`Cannot add key ${key} to non-object list item`);
        }
        (last as Record<string, unknown>)[key] = child;
        stack.push({ indent, obj: child });
      } else {
        container[key] = child;
        stack.push({ indent, obj: child });
      }
    } else if (Array.isArray(container)) {
      const last = container[container.length - 1];
      if (typeof last !== 'object' || last === null || Array.isArray(last)) {
        throw new Error(`Cannot set ${key} on non-object list item`);
      }
      (last as Record<string, unknown>)[key] = parseScalar(rest);
    } else {
      container[key] = parseScalar(rest);
    }
  }

  return root as unknown as WorkflowDefinition;
}

function parseScalar(value: string): unknown {
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (/^-?\d+$/.test(value)) return Number(value);
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

export function listWorkflowIds(): string[] {
  if (!existsSync(WORKFLOWS_DIR)) return [];
  return readdirSync(WORKFLOWS_DIR)
    .filter((f) => f.endsWith('.yaml') || f.endsWith('.yml'))
    .map((f) => f.replace(/\.(yaml|yml)$/, ''))
    .sort();
}

export function loadWorkflow(workflowId: string): WorkflowDefinition {
  const pathYaml = join(WORKFLOWS_DIR, `${workflowId}.yaml`);
  const pathYml = join(WORKFLOWS_DIR, `${workflowId}.yml`);
  const path = existsSync(pathYaml) ? pathYaml : existsSync(pathYml) ? pathYml : null;
  if (!path) throw new Error(`Workflow not found: ${workflowId}`);
  const wf = parseSimpleYaml(readFileSync(path, 'utf8'));
  if (!wf.id) wf.id = workflowId;
  return wf;
}
