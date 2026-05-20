import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const SNAPSHOT_INCLUDES = ['mcp_id', 'snapshot'];

const snapshotDataSchema = z
  .object({
    version: z.string(),
    timestamp: z.number(),
    docName: z.string(),
    artboardIndex: z.number(),
    items: z.array(z.record(z.string(), z.unknown())),
    layers: z.array(z.record(z.string(), z.unknown())),
    warnings: z.array(z.string()).optional(),
  })
  .passthrough();

const CAPTURE_JSX = `
var doc = app.activeDocument;
var captureOpts = {};
if (params.mcp_only === false) captureOpts.mcpOnly = false;
var snap = captureSnapshot(doc, captureOpts);
writeResultFile(RESULT_PATH, internalOk(snap, "snapshot_capture"));
`;

const RESTORE_JSX = `
var doc = app.activeDocument;
if (!params.snapshot) {
  writeResultFile(RESULT_PATH, internalErr(new Error("snapshot is required"), "snapshot_restore"));
} else {
  var restoreOpts = {};
  if (params.geometry === false) restoreOpts.geometry = false;
  if (params.restore_size === true) restoreOpts.restoreSize = true;
  if (params.style === false) restoreOpts.style = false;
  if (params.visibility === true) restoreOpts.visibility = true;
  var restoreResult = restoreSnapshot(doc, params.snapshot, restoreOpts);
  writeResultFile(RESULT_PATH, internalOk(restoreResult, "snapshot_restore"));
}
`;

export function register(server: McpServer): void {
  server.registerTool(
    'snapshot_capture',
    {
      title: 'Capture Document Snapshot',
      description:
        'Capture serializable state of MCP-managed items (@mcp:id in note) for rollback. ' +
        'Returns geometry, fill/stroke, opacity, and layer metadata. Does not modify the document.',
      inputSchema: {
        mcp_only: z
          .boolean()
          .optional()
          .describe('When true (default), only items with MCP IDs are captured'),
      },
      annotations: TOOL_ANNOTATIONS.snapshot_capture,
    },
    async (params) =>
      runAgentJsx(CAPTURE_JSX, params as Record<string, unknown>, {
        libraries: SNAPSHOT_INCLUDES,
        operation: 'snapshot_capture',
        activate: true,
      }),
  );

  server.registerTool(
    'snapshot_restore',
    {
      title: 'Restore Document Snapshot',
      description:
        'Restore MCP-managed items from a snapshot_capture payload. ' +
        'Mutates position, style, and optionally visibility in place; does not delete items created after capture.',
      inputSchema: {
        snapshot: snapshotDataSchema.describe('Snapshot object from snapshot_capture'),
        geometry: z
          .boolean()
          .optional()
          .describe('Restore position (default true); set false to skip geometry'),
        restore_size: z
          .boolean()
          .optional()
          .describe('Also restore width/height when geometry is enabled (default false)'),
        style: z
          .boolean()
          .optional()
          .describe('Restore fill, stroke, and opacity (default true)'),
        visibility: z
          .boolean()
          .optional()
          .describe('Restore hidden/locked state (default false)'),
      },
      annotations: TOOL_ANNOTATIONS.snapshot_restore,
    },
    async (params) =>
      runAgentJsx(RESTORE_JSX, params as Record<string, unknown>, {
        libraries: SNAPSHOT_INCLUDES,
        operation: 'snapshot_restore',
        activate: true,
      }),
  );
}
