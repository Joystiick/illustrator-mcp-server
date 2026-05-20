import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import {
  listLibraryCatalog,
  SCRIPT_DEFAULT_INCLUDES,
  SOC_INCLUDES,
} from '../../agent/library-loader.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { formatToolResult } from '../tool-executor.js';

export function register(server: McpServer): void {
  server.registerTool(
    'list_libraries',
    {
      title: 'List ExtendScript Libraries',
      description:
        'List JSX libraries from manifest.json (name, file, version, description, dependencies).',
      inputSchema: {
        include_deprecated: z
          .boolean()
          .optional()
          .describe('Include deprecated libraries (default: true)'),
      },
      annotations: TOOL_ANNOTATIONS.list_libraries,
    },
    async (params) => {
      const includeDeprecated = params.include_deprecated !== false;
      const libraries = listLibraryCatalog().filter(
        (lib) => includeDeprecated || !lib.deprecated,
      );
      return formatToolResult({
        manifest_version: '3.0.0',
        count: libraries.length,
        default_script_includes: SCRIPT_DEFAULT_INCLUDES,
        default_soc_includes: SOC_INCLUDES,
        libraries,
      });
    },
  );
}
