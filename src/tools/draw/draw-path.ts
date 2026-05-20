import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { VECTOR_FIRST_TOOL_HINT } from '../drawing/shared-schemas.js';
import { runSocOp } from './soc-bridge.js';

export function register(server: McpServer): void {
  server.registerTool(
    'draw_path',
    {
      title: 'Draw Path',
      description: `${VECTOR_FIRST_TOOL_HINT} Creates via element_create (path) with optional smooth/handles.`,
      inputSchema: {
        points: z.array(z.union([z.tuple([z.number(), z.number()]), z.null()])).min(2),
        closed: z.boolean().optional().default(true),
        smooth: z.boolean().optional(),
        handles: z.array(z.unknown()).optional(),
        mirror: z.string().optional(),
        id: z.string().optional(),
        layer: z.string().optional(),
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = {
        type: 'path',
        points: params.points,
        closed: params.closed,
      };
      if (params.smooth !== undefined) op.smooth = params.smooth;
      if (params.handles) op.handles = params.handles;
      if (params.mirror) op.mirror = params.mirror;
      if (params.id) op.id = params.id;
      if (params.layer) op.layer = params.layer;
      return runSocOp('element_create', op, { type: 'document' }, { operation: 'draw_path' });
    },
  );
}
