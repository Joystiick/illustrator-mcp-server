import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { listLibraryCatalog } from '../agent/library-loader.js';
import { AGENT_SOC_EXAMPLES_MARKDOWN } from '../prompts/agent-soc-examples.js';
import { AGENT_WORKFLOW_GUIDE_MARKDOWN } from './agent-workflow-guide.js';
import { SOC_OP_REFERENCE_MARKDOWN } from './soc-op-reference.js';
import { registerDrawingResources } from './drawing/registry.js';
import { registerCatalogResources } from './catalog/registry.js';

const RESOURCE_BASE = 'illustrator://agent';

function textResource(text: string, mimeType: 'text/markdown' | 'text/plain' = 'text/markdown') {
  return {
    contents: [
      {
        uri: '', // filled by caller
        mimeType,
        text,
      },
    ],
  };
}

function formatLibrariesMarkdown(): string {
  const entries = listLibraryCatalog();
  const lines = [
    '# ExtendScript libraries (manifest.json)',
    '',
    `Total: ${entries.length} libraries. Use \`list_libraries\` tool for JSON. Pass names to \`execute_script.includes\` or SOC \`execute_task\`.`,
    '',
    '| Library | Version | Description |',
    '|---------|---------|-------------|',
  ];
  for (const lib of entries) {
    const ver = lib.version ?? '—';
    const dep = lib.deprecated ? ' *(deprecated)*' : '';
    const desc = (lib.description || '—').replace(/\|/g, '\\|');
    lines.push(`| \`${lib.name}\`${dep} | ${ver} | ${desc} |`);
  }
  lines.push('', '## Default includes', '', '- **execute_script**: polyfills, geometry, layout, validate, mcp_id', '- **execute_task (SOC)**: full ops stack — see library-loader `SOC_INCLUDES`');
  return lines.join('\n');
}

export function registerAllResources(server: McpServer): void {
  const librariesUri = `${RESOURCE_BASE}/extendscript-libraries`;
  server.registerResource(
    'extendscript-libraries',
    librariesUri,
    {
      title: 'ExtendScript libraries',
      description: 'Catalog of JSX libraries from manifest.json (names, versions, descriptions).',
      mimeType: 'text/markdown',
    },
    () => {
      const result = textResource(formatLibrariesMarkdown());
      result.contents[0].uri = librariesUri;
      return result;
    },
  );

  const socUri = `${RESOURCE_BASE}/soc-op-reference`;
  server.registerResource(
    'soc-op-reference',
    socUri,
    {
      title: 'SOC operation reference',
      description: 'Summary of execute_task operation names (element, style, layer, align, assert, …).',
      mimeType: 'text/markdown',
    },
    () => {
      const result = textResource(SOC_OP_REFERENCE_MARKDOWN);
      result.contents[0].uri = socUri;
      return result;
    },
  );

  const guideUri = `${RESOURCE_BASE}/agent-workflow-guide`;
  server.registerResource(
    'agent-workflow-guide',
    guideUri,
    {
      title: 'Agent workflow guide',
      description: 'When to use execute_script, execute_task, or atomic MCP tools.',
      mimeType: 'text/markdown',
    },
    () => {
      const result = textResource(AGENT_WORKFLOW_GUIDE_MARKDOWN);
      result.contents[0].uri = guideUri;
      return result;
    },
  );

  const examplesUri = `${RESOURCE_BASE}/agent-soc-examples`;
  server.registerResource(
    'agent-soc-examples',
    examplesUri,
    {
      title: 'SOC batch examples',
      description:
        'execute_task examples: when/unless guards, spatial filters, batch create + assert.',
      mimeType: 'text/markdown',
    },
    () => {
      const result = textResource(AGENT_SOC_EXAMPLES_MARKDOWN);
      result.contents[0].uri = examplesUri;
      return result;
    },
  );

  registerDrawingResources(server);
  registerCatalogResources(server);
}
