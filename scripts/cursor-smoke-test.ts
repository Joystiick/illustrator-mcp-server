/**
 * Minimal smoke test for Cursor setup (Windows).
 * Usage: npx tsx scripts/cursor-smoke-test.ts
 */
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

async function callTool(client: Client, name: string, args: Record<string, unknown> = {}) {
  const result = await client.callTool({ name, arguments: args });
  if (result.isError) {
    const text = result.content?.find((c) => c.type === 'text');
    throw new Error(
      text && text.type === 'text' ? text.text : `${name} returned isError`,
    );
  }
  const text = result.content?.find((c) => c.type === 'text');
  if (!text || text.type !== 'text') {
    throw new Error(`No text content from ${name}`);
  }
  try {
    return JSON.parse(text.text) as Record<string, unknown>;
  } catch {
    return { raw: text.text };
  }
}

async function main() {
  const transport = new StdioClientTransport({
    command: 'node',
    args: ['dist/index.js'],
    cwd: process.cwd(),
  });

  const client = new Client({ name: 'cursor-smoke', version: '1.0.0' });
  await client.connect(transport);

  const steps: Array<{ name: string; run: () => Promise<void> }> = [
    {
      name: 'list_fonts',
      run: async () => {
        const result = await callTool(client, 'list_fonts', {});
        if (typeof result.count !== 'number') throw new Error('list_fonts missing count');
        console.log(`  list_fonts: OK (${result.count} fonts)`);
      },
    },
    {
      name: 'create_document',
      run: async () => {
        const result = await callTool(client, 'create_document', {
          width: 400,
          height: 300,
          color_mode: 'rgb',
        });
        if (result.success !== true && result.width == null) {
          throw new Error('create_document failed');
        }
        console.log('  create_document: OK');
      },
    },
    {
      name: 'get_document_info',
      run: async () => {
        const result = await callTool(client, 'get_document_info', {});
        if (result.width == null || result.height == null) {
          throw new Error('get_document_info missing dimensions');
        }
        console.log(`  get_document_info: OK (${result.width}x${result.height})`);
      },
    },
    {
      name: 'create_rectangle',
      run: async () => {
        const result = await callTool(client, 'create_rectangle', {
          x: 50,
          y: 50,
          width: 100,
          height: 80,
          fill_color: { r: 255, g: 0, b: 0 },
        });
        if (!result.uuid && result.success !== true) {
          throw new Error('create_rectangle failed');
        }
        console.log('  create_rectangle: OK');
      },
    },
    {
      name: 'undo',
      run: async () => {
        await callTool(client, 'undo', { steps: 1 });
        console.log('  undo: OK');
      },
    },
    {
      name: 'close_document',
      run: async () => {
        await callTool(client, 'close_document', { save: false });
        console.log('  close_document: OK');
      },
    },
  ];

  console.log('Cursor smoke test\n');
  let failed = 0;
  for (const step of steps) {
    try {
      await step.run();
    } catch (err) {
      failed++;
      console.error(`  ${step.name}: FAIL`, err instanceof Error ? err.message : err);
    }
  }

  await client.close();
  process.exit(failed > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
