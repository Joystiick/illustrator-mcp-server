import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import type { SocOp } from '../../agent/chunking.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { batchOptionsSchema, runSocBatch } from './shared.js';

const layerTaskSchema = z.enum([
  'layer_create',
  'layer_delete',
  'layer_lock',
  'layer_unlock',
  'layer_show',
  'layer_hide',
  'layer_visible',
  'layer_move',
  'layer_rename',
]);

const layerOpSchema = z.object({
  task: layerTaskSchema,
  params: z.record(z.string(), z.unknown()).optional(),
  targets: z.record(z.string(), z.unknown()).optional(),
});

const inputSchema = {
  ops: z.array(layerOpSchema).min(1).describe('Layer SOC operations'),
  options: batchOptionsSchema,
};

export function register(server: McpServer): void {
  server.registerTool(
    'layer_ops',
    {
      title: 'Layer Operations',
      description: 'Batch layer create/lock/visible/rename SOC ops via ops_layer.',
      inputSchema,
      annotations: TOOL_ANNOTATIONS.layer_ops,
    },
    async (params) => {
      const parsed = z.object(inputSchema).parse(params);
      const ops = parsed.ops.map(
        (op): SocOp => ({
          task: op.task,
          params: op.params ?? {},
          ...(op.targets ? { targets: op.targets } : {}),
        }),
      );
      return runSocBatch(ops, { options: parsed.options }, 'layer_ops');
    },
  );
}
