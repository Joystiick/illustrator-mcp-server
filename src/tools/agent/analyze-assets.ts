import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { runAgentJsx } from './shared.js';
import { TOOL_ANNOTATIONS } from './annotations.js';

const ASSETS_LIBRARIES = ['assets'];

const ANALYZE_ASSETS_JSX = `
    var scope = params.scope || "document";
    var result = analyzeAssets(scope);
    if (result.error) {
      writeResultFile(RESULT_PATH, internalErr(new Error(result.error), "analyze_assets"));
    } else {
      writeResultFile(RESULT_PATH, internalOk(result, "analyze_assets"));
    }
`;

export function register(server: McpServer): void {
  server.registerTool(
    'analyze_assets',
    {
      title: 'Analyze Assets',
      description:
        'Analyze placed and raster items for metadata: bounds, aspect ratio, orientation, and linked file paths. Scope can be selection, document, or a layer name.',
      inputSchema: {
        scope: z
          .string()
          .optional()
          .default('document')
          .describe(
            'Analysis scope: "selection", "document", or an exact Illustrator layer name.',
          ),
      },
      annotations: TOOL_ANNOTATIONS.analyze_assets,
    },
    async (params) =>
      runAgentJsx(ANALYZE_ASSETS_JSX, params as Record<string, unknown>, {
        libraries: ASSETS_LIBRARIES,
        operation: 'analyze_assets',
        activate: true,
      }),
  );
}
