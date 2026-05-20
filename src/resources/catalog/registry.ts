import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { buildCatalogIndexMarkdown } from './catalog-index.js';
import { buildCatalogWorkflowsMarkdown } from './catalog-workflows.js';

const CATALOG_BASE = 'illustrator://catalog';

function textResource(text: string, uri: string) {
  return {
    contents: [{ uri, mimeType: 'text/markdown' as const, text }],
  };
}

export const CATALOG_RESOURCE_NAMES = ['catalog-index', 'catalog-workflows'] as const;

export function registerCatalogResources(server: McpServer): void {
  const indexUri = `${CATALOG_BASE}/index`;
  server.registerResource(
    'catalog-index',
    indexUri,
    {
      title: 'Tool catalog index',
      description: 'Paginated index of catalog tools by category and stub status.',
      mimeType: 'text/markdown',
    },
    () => textResource(buildCatalogIndexMarkdown(), indexUri),
  );

  const workflowsUri = `${CATALOG_BASE}/workflows`;
  server.registerResource(
    'catalog-workflows',
    workflowsUri,
    {
      title: 'Catalog workflows',
      description: 'Logo, icon, and print workflow decision trees and YAML packs.',
      mimeType: 'text/markdown',
    },
    () => textResource(buildCatalogWorkflowsMarkdown(), workflowsUri),
  );
}
