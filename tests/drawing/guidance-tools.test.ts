import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { describe, expect, it, vi } from 'vitest';
import { captureInputSchema } from '../../test/unit/helpers/tool-schema.js';
import { register as registerGuidance } from '../../src/tools/drawing/get-drawing-guidance.js';
import { register as registerListTools } from '../../src/tools/drawing/list-drawing-tools.js';
import { register as registerListRecipes } from '../../src/tools/drawing/list-shape-recipes.js';

type ToolHandler = (params: Record<string, unknown>) => Promise<{ content: Array<{ type: string; text?: string }> }>;

function captureHandler(reg: (server: McpServer) => void): ToolHandler {
  let handler: ToolHandler | undefined;
  const server = {
    registerTool: vi.fn((_name: string, _config: unknown, fn: ToolHandler) => {
      handler = fn;
    }),
  } as unknown as McpServer;
  reg(server);
  if (!handler) throw new Error('handler not registered');
  return handler;
}

describe('drawing guidance tools', () => {
  it('get_drawing_guidance schema accepts intent', () => {
    const schema = captureInputSchema(registerGuidance);
    expect(schema.safeParse({ intent: 'icon' }).success).toBe(true);
  });

  it('get_drawing_guidance returns tools for primitive', async () => {
    const handler = captureHandler(registerGuidance);
    const result = await handler({ intent: 'primitive' });
    const payload = JSON.parse(result.content[0]!.text!) as { recommended_tools: string[] };
    expect(payload.recommended_tools).toContain('draw_rectangle');
  });

  it('list_drawing_tools returns catalog', async () => {
    const handler = captureHandler(registerListTools);
    const result = await handler({});
    const payload = JSON.parse(result.content[0]!.text!) as { categories: Record<string, string[]> };
    expect(payload.categories.primitives).toContain('draw_star');
  });

  it('list_shape_recipes returns recipes', async () => {
    const handler = captureHandler(registerListRecipes);
    const result = await handler({});
    const payload = JSON.parse(result.content[0]!.text!) as { count: number };
    expect(payload.count).toBeGreaterThanOrEqual(10);
  });
});
