import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { GENERATED_CATALOG, getCatalogEntries } from '../../src/tools/generated/registry.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CATALOG_PATH = join(__dirname, '..', '..', 'tool-catalog', 'catalog.json');

describe('tool catalog', () => {
  afterEach(() => {
    delete process.env.ILLUSTRATOR_MCP_INCLUDE_STUBS;
  });

  it('catalog.json has 500 unique tools', () => {
    const catalog = JSON.parse(readFileSync(CATALOG_PATH, 'utf8')) as { count: number; tools: unknown[] };
    expect(catalog.count).toBe(500);
    expect(catalog.tools).toHaveLength(500);
  });

  it('generated catalog metadata matches', () => {
    expect(GENERATED_CATALOG.length).toBe(500);
    const names = new Set(GENERATED_CATALOG.map((e) => e.name));
    expect(names.size).toBe(500);
  });

  it('stable impl types are marked stable in generated metadata', () => {
    const stableImpls = GENERATED_CATALOG.filter((e) =>
      e.impl === 'soc' || e.impl === 'recipe' || e.impl === 'delegate',
    );
    expect(stableImpls.length).toBeGreaterThan(0);
    expect(stableImpls.every((e) => e.status === 'stable')).toBe(true);
  });

  it('tier filtering', () => {
    const minimal = getCatalogEntries('minimal');
    const standard = getCatalogEntries('standard');
    const full = getCatalogEntries('full');
    expect(minimal.length).toBeLessThan(standard.length);
    expect(standard.length).toBeLessThan(full.length);
    expect(full.length).toBe(500);
    expect(minimal.length).toBeGreaterThanOrEqual(10);
    expect(standard.length).toBeGreaterThanOrEqual(150);
  });

  it('full_stable excludes stub tools by default', () => {
    const full = getCatalogEntries('full');
    const fullStable = getCatalogEntries('full_stable');
    const stubs = GENERATED_CATALOG.filter((e) => e.status === 'stub');
    expect(stubs.length).toBeGreaterThan(0);
    expect(fullStable.length).toBe(full.length - stubs.length);
    expect(fullStable.every((e) => e.status !== 'stub')).toBe(true);
    expect(fullStable.length).toBeLessThan(full.length);
  });

  it('full_stable includes stubs when ILLUSTRATOR_MCP_INCLUDE_STUBS=1', () => {
    process.env.ILLUSTRATOR_MCP_INCLUDE_STUBS = '1';
    const full = getCatalogEntries('full');
    const fullStable = getCatalogEntries('full_stable');
    expect(fullStable.length).toBe(full.length);
  });
});
