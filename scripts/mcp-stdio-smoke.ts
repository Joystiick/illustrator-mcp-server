/**
 * Smoke-test the MCP server over stdio (no Illustrator required for list/catalog steps).
 * Usage: npm run build && npx tsx scripts/mcp-stdio-smoke.ts
 */
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

async function main(): Promise<void> {
  const cwd = process.cwd();
  const transport = new StdioClientTransport({
    command: 'node',
    args: ['dist/index.js'],
    cwd,
    env: { ...process.env, ILLUSTRATOR_MCP_TOOL_TIER: process.env.ILLUSTRATOR_MCP_TOOL_TIER ?? 'minimal' },
  });

  const client = new Client({ name: 'mcp-stdio-smoke', version: '1.0.0' });
  await client.connect(transport);

  const tools = await client.listTools();
  const toolCount = tools.tools?.length ?? 0;
  if (toolCount < 10) {
    throw new Error(`Expected many tools, got ${toolCount}`);
  }
  console.log(`listTools: OK (${toolCount} tools)`);

  const resources = await client.listResources();
  const resCount = resources.resources?.length ?? 0;
  if (resCount < 1) {
    throw new Error('Expected at least one resource');
  }
  console.log(`listResources: OK (${resCount} resources)`);

  const catalog = await client.callTool({
    name: 'list_tools_catalog',
    arguments: { limit: 5, offset: 0 },
  });
  const catText = catalog.content?.find((c) => c.type === 'text');
  if (!catText || catText.type !== 'text') {
    throw new Error('list_tools_catalog: no text content');
  }
  const parsed = JSON.parse(catText.text) as { total?: number; tools?: unknown[] };
  if (typeof parsed.total !== 'number') {
    throw new Error('list_tools_catalog: missing total');
  }
  console.log(`list_tools_catalog: OK (total=${parsed.total}, page=${parsed.tools?.length ?? 0})`);

  await transport.close();
  console.log('\nMCP stdio smoke: all checks passed.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
