import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { SocOp } from '../../agent/chunking.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const RECIPES_DIR = join(__dirname, '..', '..', 'recipes', 'shapes');

export interface RecipeParamDef {
  type: 'number' | 'string' | 'boolean';
  default?: unknown;
  description?: string;
}

export interface ShapeRecipe {
  id: string;
  title: string;
  description?: string;
  params?: Record<string, RecipeParamDef>;
  ops: SocOp[];
}

const TEMPLATE_RE = /\{\{(\w+)\}\}/g;

function recipesDir(): string {
  return RECIPES_DIR;
}

export function listRecipeIds(): string[] {
  if (!existsSync(recipesDir())) return [];
  return readdirSync(recipesDir())
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace(/\.json$/, ''))
    .sort();
}

export function loadRecipe(recipeId: string): ShapeRecipe {
  const path = join(recipesDir(), `${recipeId}.json`);
  if (!existsSync(path)) {
    throw new Error(`Recipe not found: ${recipeId}`);
  }
  const raw = JSON.parse(readFileSync(path, 'utf8')) as ShapeRecipe;
  if (!raw.id) raw.id = recipeId;
  if (!raw.ops?.length) {
    throw new Error(`Recipe ${recipeId} has no ops`);
  }
  return raw;
}

function resolveParamDefaults(recipe: ShapeRecipe): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, def] of Object.entries(recipe.params ?? {})) {
    if (def.default !== undefined) out[key] = def.default;
  }
  return out;
}

function substituteValue(value: unknown, params: Record<string, unknown>): unknown {
  if (typeof value === 'string') {
    const full = value.match(/^\{\{(\w+)\}\}$/);
    if (full) return params[full[1]!] ?? value;
    return value.replace(TEMPLATE_RE, (_, key: string) => String(params[key] ?? `{{${key}}}`));
  }
  if (Array.isArray(value)) {
    return value.map((v) => substituteValue(v, params));
  }
  if (value && typeof value === 'object') {
    const obj: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      obj[k] = substituteValue(v, params);
    }
    return obj;
  }
  return value;
}

export function expandRecipe(
  recipeId: string,
  overrides?: Record<string, unknown>,
  context?: { layer?: string; document?: string },
): { recipe: ShapeRecipe; params: Record<string, unknown>; ops: SocOp[] } {
  const recipe = loadRecipe(recipeId);
  const params = { ...resolveParamDefaults(recipe), ...overrides };

  const ops: SocOp[] = recipe.ops.map((op) => {
    const expanded: SocOp = {
      task: op.task,
      params: op.params ? (substituteValue(op.params, params) as Record<string, unknown>) : undefined,
      targets: op.targets ? (substituteValue(op.targets, params) as Record<string, unknown>) : undefined,
    };
    if (op.when !== undefined) expanded.when = substituteValue(op.when, params);
    if (op.unless !== undefined) expanded.unless = substituteValue(op.unless, params);

    if (context?.layer && expanded.params && expanded.params.layer === undefined) {
      expanded.params = { ...expanded.params, layer: context.layer };
    }
    return expanded;
  });

  return { recipe, params, ops };
}

export function summarizeRecipe(recipe: ShapeRecipe): {
  id: string;
  title: string;
  description?: string;
  params: Record<string, RecipeParamDef>;
} {
  return {
    id: recipe.id,
    title: recipe.title,
    description: recipe.description,
    params: recipe.params ?? {},
  };
}
