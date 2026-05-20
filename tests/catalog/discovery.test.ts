import { describe, expect, it } from 'vitest';
import {
  getCatalogTools,
  isStubTool,
  listWorkflowIds,
  loadWorkflow,
} from '../../src/catalog/catalog-loader.js';
import { buildCatalogIndexMarkdown } from '../../src/resources/catalog/catalog-index.js';
import { buildCatalogWorkflowsMarkdown } from '../../src/resources/catalog/catalog-workflows.js';

describe('catalog discovery', () => {
  it('detects jsx tools as stubs', () => {
    const jsx = getCatalogTools().filter((t) => t.impl === 'jsx');
    expect(jsx.length).toBeGreaterThan(0);
    expect(jsx.every(isStubTool)).toBe(true);
    const stableSoc = getCatalogTools().filter((t) => t.impl === 'soc');
    expect(stableSoc.every((t) => !isStubTool(t))).toBe(true);
  });

  it('loads logo_from_sketch workflow', () => {
    expect(listWorkflowIds()).toContain('logo_from_sketch');
    const wf = loadWorkflow('logo_from_sketch');
    expect(wf.title).toMatch(/sketch/i);
    expect(wf.steps.length).toBeGreaterThanOrEqual(3);
    expect(wf.steps[0]?.tool).toBe('place_file');
  });

  it('catalog index markdown includes pagination hint', () => {
    const md = buildCatalogIndexMarkdown({ limit: 5 });
    expect(md).toContain('list_tools_catalog');
    expect(md).toContain('stub');
  });

  it('catalog workflows markdown lists packs', () => {
    const md = buildCatalogWorkflowsMarkdown();
    expect(md).toContain('logo_from_sketch');
  });
});
