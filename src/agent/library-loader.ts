import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

interface ManifestLibrary {
  file: string;
  version?: string;
  dependencies?: string[];
  deprecated?: boolean;
  description?: string;
}

interface Manifest {
  version?: string;
  description?: string;
  libraries: Record<string, ManifestLibrary>;
}

export interface LibraryCatalogEntry {
  name: string;
  file: string;
  version?: string;
  description: string;
  deprecated?: boolean;
  dependencies: string[];
}

const __dirname = dirname(fileURLToPath(import.meta.url));
const LIB_ROOT = join(__dirname, '..', 'jsx', 'libraries');

let manifestCache: Manifest | null = null;

function loadManifest(): Manifest {
  if (!manifestCache) {
    const raw = readFileSync(join(LIB_ROOT, 'manifest.json'), 'utf8');
    manifestCache = JSON.parse(raw) as Manifest;
  }
  return manifestCache;
}

/** Topological load order for requested library names. */
export function resolveLibraries(requested: string[]): string[] {
  const manifest = loadManifest();
  const order: string[] = [];
  const visiting = new Set<string>();
  const visited = new Set<string>();

  function visit(name: string): void {
    if (visited.has(name)) return;
    if (visiting.has(name)) {
      throw new Error(`Circular library dependency involving "${name}"`);
    }
    const lib = manifest.libraries[name];
    if (!lib) {
      throw new Error(`Unknown library: ${name}. See manifest.json for available libraries.`);
    }
    visiting.add(name);
    for (const dep of lib.dependencies ?? []) {
      visit(dep);
    }
    visiting.delete(name);
    if (!visited.has(name)) {
      visited.add(name);
      order.push(name);
    }
  }

  for (const name of requested) {
    visit(name);
  }
  return order;
}

export function loadLibrarySources(requested: string[]): string {
  const manifest = loadManifest();
  const order = resolveLibraries(requested);
  const parts: string[] = [];
  for (const name of order) {
    const lib = manifest.libraries[name];
    const filePath = join(LIB_ROOT, lib.file);
    if (!existsSync(filePath)) {
      throw new Error(`Library file missing: ${filePath}`);
    }
    parts.push(`// --- library: ${name} ---\n`);
    parts.push(readFileSync(filePath, 'utf8'));
    parts.push('\n');
  }
  return parts.join('\n');
}

/** Default includes for execute_script. */
export const SCRIPT_DEFAULT_INCLUDES = ['polyfills', 'geometry', 'layout', 'validate', 'mcp_id'];

/** Minimal stack for validate_op (contracts.jsx validateOpParams). */
export const VALIDATE_OP_INCLUDES = ['contracts'];

/** Target query stack for query_items (declarative selection). */
export const QUERY_INCLUDES = [
  'polyfills',
  'contracts',
  'item_ref',
  'targets',
  'task_pipeline',
] as const;

/** spatial_query: collectTargets spatial predicates + heap ID resolution for nearTo. */
export const SPATIAL_QUERY_INCLUDES = [
  ...QUERY_INCLUDES,
  'mcp_id',
  'heap',
] as const;

/** field_eval demos (evaluate_fields tool). */
export const FIELD_EVAL_INCLUDES = [
  'polyfills',
  'contracts',
  'item_ref',
  'targets',
  'field_eval',
  'generative',
] as const;

/** Full SOC stack for execute_task / execute_op_batch. */
export const SOC_INCLUDES = [
  'polyfills',
  'contracts',
  'item_ref',
  'targets',
  'mcp_id',
  'heap',
  'snapshot',
  'field_eval',
  'task_pipeline',
  'ops_journal',
  'ops_core',
  'ops_element',
  'ops_group',
  'ops_layer',
  'ops_style',
  'ops_text',
  'ops_align',
  'ops_measure',
  'ops_compound',
  'geo_ir',
  'curves',
  'session',
  'generative',
  'geo_boolean',
  'checkpoint',
  'auto_tag',
];

export function listAvailableLibraries(): string[] {
  return Object.keys(loadManifest().libraries);
}

/** Manifest library names with descriptions (for list_libraries and MCP resources). */
export function listLibraryCatalog(): LibraryCatalogEntry[] {
  const manifest = loadManifest();
  return Object.entries(manifest.libraries)
    .map(([name, lib]) => ({
      name,
      file: lib.file,
      version: lib.version,
      description: lib.description ?? '',
      deprecated: lib.deprecated,
      dependencies: lib.dependencies ?? [],
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
