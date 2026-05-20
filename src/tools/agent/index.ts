import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { register as registerListLibraries } from './list-libraries.js';
import { register as registerExecuteScript } from './execute-script.js';
import { register as registerExecuteTask } from './execute-task.js';
import { register as registerCapturePreview } from './capture-preview.js';
import { register as registerJournal } from './journal.js';
import { register as registerPathImportSvg } from './path-import-svg.js';

/** Core agent tools exercised by scripts/agent-smoke-test.ts */
export function registerAgentCoreTools(server: McpServer): void {
  registerListLibraries(server);
  registerExecuteScript(server);
  registerExecuteTask(server);
  registerCapturePreview(server);
  registerPathImportSvg(server);
  registerJournal(server);
}
