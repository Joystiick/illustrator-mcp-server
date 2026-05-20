import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { registerAllTools } from './tools/registry.js';
import { registerAllPrompts } from './prompts/registry.js';
import { registerAgentPrompts } from './prompts/agent-framework.js';
import { registerDrawingPrompts } from './prompts/drawing-workflows.js';
import { registerAllResources } from './resources/registry.js';

export function createServer(): McpServer {
  const server = new McpServer({
    name: 'illustrator-mcp-server',
    version: '2.2.0',
  });

  registerAllTools(server);
  registerAllPrompts(server);
  registerAgentPrompts(server);
  registerDrawingPrompts(server);
  registerAllResources(server);

  return server;
}
