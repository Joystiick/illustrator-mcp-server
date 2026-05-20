import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { register as registerListToolsCatalog } from './list-tools-catalog.js';
import { register as registerSearchTools } from './search-tools.js';
import { register as registerGetToolSchema } from './get-tool-schema.js';
import { register as registerSuggestNextTool } from './suggest-next-tool.js';
import { register as registerListWorkflows } from './list-workflows.js';
import { register as registerGetWorkflow } from './get-workflow.js';
import { register as registerRunWorkflow } from './run-workflow.js';

export function registerCatalogMetaTools(server: McpServer): void {
  registerListToolsCatalog(server);
  registerSearchTools(server);
  registerGetToolSchema(server);
  registerSuggestNextTool(server);
  registerListWorkflows(server);
  registerGetWorkflow(server);
  registerRunWorkflow(server);
}
