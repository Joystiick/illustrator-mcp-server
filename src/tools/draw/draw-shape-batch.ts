import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { drawBatchOptionsSchema, VECTOR_FIRST_TOOL_HINT } from '../drawing/shared-schemas.js';
import { runSocOp } from './soc-bridge.js';

export function register(server: McpServer): void {
  server.registerTool(
    'draw_shape_batch',
    {
      title: 'Draw Shape Batch',
      description: `${VECTOR_FIRST_TOOL_HINT} Creates many shapes via element_create_batch.`,
      inputSchema: {
        template: z.record(z.string(), z.unknown()).describe('Template shape params (type, width, …)'),
        items: z.array(z.record(z.string(), z.unknown())).min(1).describe('Per-item overrides (x, y, id)'),
        layer: z.string().optional(),
        options: drawBatchOptionsSchema,
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = {
        template: params.template,
        items: params.items,
      };
      if (params.layer) op.layer = params.layer;
      return runSocOp(
        'element_create_batch',
        op,
        { type: 'document' },
        { operation: 'draw_shape_batch', batchOptions: params.options },
      );
    },
  );
}
