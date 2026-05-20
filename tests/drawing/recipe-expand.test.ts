import { describe, expect, it } from 'vitest';
import { expandRecipe, listRecipeIds, loadRecipe } from '../../src/tools/drawing/recipe-expand.js';

describe('recipe-expand', () => {
  it('lists shape recipes', () => {
    const ids = listRecipeIds();
    expect(ids.length).toBeGreaterThanOrEqual(10);
    expect(ids).toContain('badge');
    expect(ids).toContain('arrow');
  });

  it('loads recipe metadata', () => {
    const recipe = loadRecipe('gear');
    expect(recipe.id).toBe('gear');
    expect(recipe.ops.length).toBeGreaterThan(0);
  });

  it('expands templates with overrides', () => {
    const { ops, params } = expandRecipe('badge', { label: 'SALE', cx: 50 });
    expect(params.label).toBe('SALE');
    expect(params.cx).toBe(50);
    expect(ops[0]?.task).toBe('element_create');
    const textOp = ops.find((o) => o.task === 'text_create');
    expect(textOp?.params?.contents).toBe('SALE');
  });

  it('verify_recipe_batch shape for star_badge', () => {
    const { ops } = expandRecipe('star_badge', { points: 6 });
    expect(ops[0]?.params?.numPoints ?? ops[0]?.params?.numPoints).toBeDefined();
  });
});
