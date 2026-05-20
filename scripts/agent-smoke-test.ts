/**
 * Agent framework smoke test (Windows-oriented).
 *
 * Usage:
 *   npm run build
 *   npx tsx scripts/agent-smoke-test.ts
 *
 * Illustrator-backed steps run only when process "Illustrator" is running (Windows).
 * list_libraries always runs (no Illustrator required).
 */
import { execSync } from 'node:child_process';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

interface Envelope {
  ok: boolean;
  result?: Record<string, unknown>;
  error?: { message: string; code?: string };
  diagnostics?: Record<string, unknown>;
}

function isIllustratorRunning(): boolean {
  if (process.platform !== 'win32') return false;
  try {
    const out = execSync('tasklist /FI "IMAGENAME eq Illustrator.exe" /NH', {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    return /Illustrator\.exe/i.test(out);
  } catch {
    return false;
  }
}

async function callTool(
  client: Client,
  name: string,
  args: Record<string, unknown> = {},
): Promise<Envelope> {
  const result = await client.callTool({ name, arguments: args });
  const text = result.content?.find((c) => c.type === 'text');
  if (!text || text.type !== 'text') {
    throw new Error(`${name}: no text content`);
  }
  const parsed = JSON.parse(text.text) as Envelope & Record<string, unknown>;
  if (result.isError) {
    const msg = parsed.error?.message ?? `${name} failed`;
    throw new Error(msg);
  }
  if (typeof parsed.ok === 'boolean') {
    if (!parsed.ok) {
      throw new Error(parsed.error?.message ?? `${name} failed`);
    }
    return parsed;
  }
  return { ok: true, result: parsed };
}

async function ensureDocument(client: Client): Promise<void> {
  await callTool(client, 'create_document', {
    width: 400,
    height: 300,
    color_mode: 'rgb',
  });
}

async function main() {
  const illustratorUp = isIllustratorRunning();
  console.log('Agent smoke test\n');
  console.log(
    illustratorUp
      ? '  Illustrator: running (Illustrator.exe found)'
      : '  Illustrator: not running — skipping document steps',
  );

  const transport = new StdioClientTransport({
    command: 'node',
    args: ['dist/index.js'],
    cwd: process.cwd(),
  });

  const client = new Client({ name: 'agent-smoke', version: '1.0.0' });
  await client.connect(transport);

  const steps: Array<{ name: string; skip?: boolean; run: () => Promise<void> }> = [
    {
      name: 'list_libraries',
      run: async () => {
        const env = await callTool(client, 'list_libraries', {});
        const result = env.result as { count?: number; libraries?: unknown[] };
        if (typeof result?.count !== 'number' || !Array.isArray(result.libraries)) {
          throw new Error('list_libraries: unexpected result shape');
        }
        console.log(`  list_libraries: OK (${result.count} libraries)`);
      },
    },
    {
      name: 'execute_script (red rect via geometry)',
      skip: !illustratorUp,
      run: async () => {
        await ensureDocument(client);
        const script = [
          'var rect = rectXY(30, 30, 50, 40);',
          'rect.filled = true;',
          'rect.fillColor = makeRGBColor(255, 0, 0);',
          'rect.stroked = false;',
          'return { created: true, typename: rect.typename };',
        ].join('\n');
        const env = await callTool(client, 'execute_script', {
          script,
          includes: ['geometry'],
          preview: false,
        });
        const result = env.result as { created?: boolean };
        if (result?.created !== true) {
          throw new Error('execute_script: expected created:true in result');
        }
        console.log('  execute_script: OK (red rect via rectXY)');
      },
    },
    {
      name: 'execute_task (element_create + assert_exists)',
      skip: !illustratorUp,
      run: async () => {
        const env = await callTool(client, 'execute_task', {
          ops: [
            {
              task: 'element_create',
              params: {
                id: 'agent_smoke_rect',
                type: 'rect',
                x: 120,
                y: 40,
                w: 60,
                h: 35,
                fill: { r: 255, g: 0, b: 0 },
              },
            },
            {
              task: 'assert_exists',
              params: { ids: ['agent_smoke_rect'] },
            },
          ],
          options: { strict: true, summaryOnly: true },
          preview: false,
        });
        const batch = env.result as { ok?: boolean; stats?: { failed?: number } };
        if (batch?.ok === false || (batch?.stats?.failed ?? 0) > 0) {
          throw new Error('execute_task batch failed');
        }
        console.log('  execute_task: OK (element_create + assert_exists)');
      },
    },
    {
      name: 'path_import_svg (M L path)',
      skip: !illustratorUp,
      run: async () => {
        const env = await callTool(client, 'path_import_svg', {
          d: 'M 200 80 L 260 80 L 260 130 Z',
          fill: { r: 0, g: 80, b: 200 },
          id: 'agent_smoke_path',
        });
        const drawn = env.result as { ok?: boolean; uuid?: string };
        if (drawn?.ok !== true && !drawn?.uuid) {
          throw new Error('path_import_svg: missing uuid/ok');
        }
        console.log('  path_import_svg: OK');
      },
    },
    {
      name: 'capture_preview',
      skip: !illustratorUp,
      run: async () => {
        const raw = await client.callTool({
          name: 'capture_preview',
          arguments: { scale: 1, max_labels: 20 },
        });
        const text = raw.content?.find((c) => c.type === 'text');
        if (!text || text.type !== 'text') throw new Error('capture_preview: no text');
        const env = JSON.parse(text.text) as Envelope;
        if (env.ok === false) throw new Error(env.error?.message ?? 'capture_preview failed');
        const data = env.result as { width?: number; height?: number };
        if (!data?.width || !data?.height) {
          throw new Error('capture_preview: missing dimensions');
        }
        const hasImage = raw.content?.some((c) => c.type === 'image');
        console.log(
          `  capture_preview: OK (${data.width}x${data.height}${hasImage ? ', image attached' : ''})`,
        );
      },
    },
    {
      name: 'close_document',
      skip: !illustratorUp,
      run: async () => {
        await callTool(client, 'close_document', { save: false });
        console.log('  close_document: OK');
      },
    },
  ];

  let failed = 0;
  let skipped = 0;
  for (const step of steps) {
    if (step.skip) {
      skipped++;
      console.log(`  ${step.name}: SKIP (Illustrator not running)`);
      continue;
    }
    try {
      await step.run();
    } catch (err) {
      failed++;
      console.error(
        `  ${step.name}: FAIL`,
        err instanceof Error ? err.message : err,
      );
    }
  }

  await client.close();

  console.log('');
  console.log(
    `Done: ${steps.length - failed - skipped} passed, ${failed} failed, ${skipped} skipped`,
  );
  process.exit(failed > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
