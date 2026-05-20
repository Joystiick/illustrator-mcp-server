import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { SOC_INCLUDES, loadLibrarySources } from '../../agent/library-loader.js';
import { formatEnvelope } from '../../errors/envelope.js';
import { executeAgentJsx, formatEnvelopeResult } from '../tool-executor.js';
import { TOOL_ANNOTATIONS } from './annotations.js';

const onErrorSchema = z
  .enum(['strict', 'skip', 'rollback'])
  .optional()
  .describe('Replay error policy: strict (stop), skip (continue), rollback (restore snapshot)');

const SUMMARY_JSX = `
var doc = app.activeDocument;
if (!doc) {
  writeResultFile(RESULT_PATH, internalErr({ message: "No active document" }, "journal_summary"));
} else {
  var docName = (params.document_name && params.document_name.length > 0)
    ? params.document_name
    : doc.name;
  journalGet(docName, doc);
  var summary = journalSummary(docName);
  summary.documentName = docName;
  writeResultFile(RESULT_PATH, internalOk(summary, "journal_summary"));
}
`;

const REPLAY_JSX = `
var doc = app.activeDocument;
if (!doc) {
  writeResultFile(RESULT_PATH, internalErr({ message: "No active document" }, "journal_replay"));
} else {
  var docName = (params.document_name && params.document_name.length > 0)
    ? params.document_name
    : doc.name;
  var entries = journalGet(docName, doc);
  if (!entries || entries.length === 0) {
    writeResultFile(RESULT_PATH, internalErr(
      { message: "No journal entries for '" + docName + "'" },
      "journal_replay"
    ));
  } else {
    var replayOpts = {};
    if (params.on_error) replayOpts.onError = params.on_error;
    if (params.from_batch_id) replayOpts.fromBatchId = params.from_batch_id;
    var replayResult = journalReplay(doc, entries, replayOpts);
    replayResult.operation = "journal_replay";
    writeResultFile(RESULT_PATH, replayResult);
  }
}
`;

export function register(server: McpServer): void {
  server.registerTool(
    'journal_summary',
    {
      title: 'Journal Summary',
      description:
        'Summarize the operation journal for the active document (batch count, op count, timestamps). ' +
        'Requires prior batches recorded with execute_task / execute_compound / executeOpBatch option journal: true.',
      inputSchema: {
        document_name: z
          .string()
          .optional()
          .describe('Document name key (default: active document name)'),
      },
      annotations: TOOL_ANNOTATIONS.journal_summary,
    },
    async (params) => {
      const raw = await executeAgentJsx(SUMMARY_JSX, params, {
        libraries: SOC_INCLUDES,
        operation: 'journal_summary',
        libraryLoader: loadLibrarySources,
        activate: true,
      });
      const envelope = formatEnvelope(raw, 'journal_summary');
      return formatEnvelopeResult(envelope);
    },
  );

  server.registerTool(
    'journal_replay',
    {
      title: 'Journal Replay',
      description:
        'Replay journaled SOC batches onto the active document via ops_journal. ' +
        'Use after recording batches with journal: true. Does not clear the document first — ' +
        'use execute_task recompute for full rebuild.',
      inputSchema: {
        document_name: z
          .string()
          .optional()
          .describe('Document name key (default: active document name)'),
        on_error: onErrorSchema,
        from_batch_id: z
          .string()
          .optional()
          .describe('Incremental replay: skip entries until this batchId, then replay the rest'),
      },
      annotations: TOOL_ANNOTATIONS.journal_replay,
    },
    async (params) => {
      const raw = await executeAgentJsx(REPLAY_JSX, params, {
        libraries: SOC_INCLUDES,
        operation: 'journal_replay',
        libraryLoader: loadLibrarySources,
        activate: true,
      });
      const envelope = formatEnvelope(raw, 'journal_replay');
      return formatEnvelopeResult(envelope);
    },
  );
}
