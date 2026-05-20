import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { captureAnnotatedPreview } from '../../vlm/preview.js';
import { formatEnvelope } from '../../errors/envelope.js';
import { formatEnvelopeResult } from '../tool-executor.js';
import { TOOL_ANNOTATIONS } from './annotations.js';

export function register(server: McpServer): void {
  server.registerTool(
    'verify_hypothesis',
    {
      title: 'Verify Layout Hypothesis',
      description:
        'Heuristic check whether target item bounding boxes match a natural-language layout hypothesis using VLM DOM map.',
      inputSchema: {
        hypothesis: z.string().describe('Layout hypothesis in plain language'),
        target_ids: z
          .array(z.string())
          .optional()
          .describe('MCP IDs or UUIDs to focus on (default: all labeled items)'),
      },
      annotations: TOOL_ANNOTATIONS.verify_hypothesis,
    },
    async (params) => {
      const preview = await captureAnnotatedPreview();
      const nodes = preview.domMap.nodes;
      const focus = params.target_ids?.length
        ? nodes.filter((n) => params.target_ids!.includes(n.id))
        : nodes;

      const h = params.hypothesis.toLowerCase();
      const checks: Array<{ check: string; passed: boolean; detail: string }> = [];

      if (h.includes('left') || h.includes('right') || h.includes('above') || h.includes('below')) {
        for (const node of focus) {
          const relHit = node.relations.some((r) => {
            const rl = r.toLowerCase();
            return (
              (h.includes('left') && rl.includes('left of')) ||
              (h.includes('right') && rl.includes('right of')) ||
              (h.includes('above') && rl.includes('above')) ||
              (h.includes('below') && rl.includes('below'))
            );
          });
          checks.push({
            check: `spatial:${node.id}`,
            passed: relHit,
            detail: node.relations.join('; ') || 'no relations',
          });
        }
      } else {
        checks.push({
          check: 'dom_summary',
          passed: focus.length > 0,
          detail: preview.domMap.summary,
        });
      }

      const passed = checks.length > 0 && checks.every((c) => c.passed);
      const envelope = formatEnvelope(
        {
          hypothesis: params.hypothesis,
          passed,
          checks,
          itemCount: focus.length,
          domMap: preview.domMap,
        },
        'verify_hypothesis',
      );
      return formatEnvelopeResult(envelope, [
        { data: preview.imageBase64, mimeType: preview.mimeType },
      ]);
    },
  );
}
