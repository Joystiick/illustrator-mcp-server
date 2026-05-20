import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { booleanToRegions, type BooleanOp } from '../../geometry/boolean.js';
import {
  extractedPathsToRings,
  type ExtractedPath,
} from '../../geometry/path-extract.js';
import { resolveLibraries } from '../../agent/library-loader.js';
import { coerceBoolean } from '../modify/shared.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { agentStepToToolResult, runAgentJsxStep } from './shared.js';

const BOOLEAN_LIBRARIES = resolveLibraries(['geo_boolean']);

const EXTRACT_JSX = `
var extractStr = extractPathGeometry(params.mcp_ids);
var data = jsonParse(extractStr);
if (data.error) {
  writeResultFile(RESULT_PATH, internalErr({ message: data.message || data.errorCode }, "path_boolean_extract"));
} else {
  writeResultFile(RESULT_PATH, internalOk(data, "path_boolean_extract"));
}
`;

const RECONSTRUCT_JSX = `
var reconStr = reconstructRegions({
  regions: params.regions,
  layer: params.layer_name || null,
  style: params.style || {},
  name: params.name || null
});
var data = jsonParse(reconStr);
if (data.error) {
  writeResultFile(RESULT_PATH, internalErr({ message: data.message || data.errorCode }, "path_boolean_reconstruct"));
} else {
  writeResultFile(RESULT_PATH, internalOk(data, "path_boolean_reconstruct"));
}
`;

const DELETE_JSX = `
var delStr = deleteByMcpIds(params.mcp_ids);
var data = jsonParse(delStr);
writeResultFile(RESULT_PATH, internalOk(data, "path_boolean_delete"));
`;

interface ExtractResult {
  paths: ExtractedPath[];
  warnings?: string[];
}

interface ReconstructResult {
  ids: string[];
  itemTypes: string[];
  bounds: number[];
  regionCount: number;
}

async function extractPaths(mcpIds: string[]) {
  return runAgentJsxStep<ExtractResult>(
    EXTRACT_JSX,
    { mcp_ids: mcpIds },
    { libraries: BOOLEAN_LIBRARIES, operation: 'path_boolean_extract' },
  );
}

export function register(server: McpServer): void {
  server.registerTool(
    'path_boolean',
    {
      title: 'Path Boolean',
      description:
        'Perform unite, subtract, intersect, or xor on PathItems by MCP ID. Geometry is extracted in Illustrator, boolean-computed in Node (polygon-clipping), then reconstructed as path/compound path.',
      inputSchema: {
        subject_uuids: z
          .array(z.string())
          .min(1)
          .describe('MCP IDs of subject PathItems'),
        clip_uuids: z
          .array(z.string())
          .min(1)
          .describe('MCP IDs of clip PathItems'),
        operation: z
          .enum(['unite', 'subtract', 'intersect', 'xor'])
          .describe('Boolean operation'),
        delete_sources: coerceBoolean
          .optional()
          .default(false)
          .describe('Delete source paths after successful reconstruction'),
        layer_name: z.string().optional().describe('Layer for the result'),
        name: z.string().optional().describe('Base name for created items'),
      },
      annotations: TOOL_ANNOTATIONS.path_boolean,
    },
    async (params) => {
      const warnings: string[] = [];

      const subjectStep = await extractPaths(params.subject_uuids);
      if (!subjectStep.envelope.ok) {
        return agentStepToToolResult(subjectStep.envelope);
      }
      const subjectData = subjectStep.envelope.result!;
      if (subjectData.warnings?.length) warnings.push(...subjectData.warnings);

      const clipStep = await extractPaths(params.clip_uuids);
      if (!clipStep.envelope.ok) {
        return agentStepToToolResult(clipStep.envelope);
      }
      const clipData = clipStep.envelope.result!;
      if (clipData.warnings?.length) warnings.push(...clipData.warnings);

      let regions;
      try {
        const subjectRings = extractedPathsToRings(subjectData.paths);
        const clipRings = extractedPathsToRings(clipData.paths);
        regions = booleanToRegions(
          subjectRings,
          clipRings,
          params.operation as BooleanOp,
        );
      } catch (e) {
        const message = e instanceof Error ? e.message : String(e);
        return agentStepToToolResult({
          ok: false,
          error: { code: 'G001', message },
        });
      }

      if (regions.length === 0) {
        return agentStepToToolResult({
          ok: false,
          error: { code: 'G001', message: 'Boolean operation produced no regions' },
          warnings,
        });
      }

      const styleSource = subjectData.paths[0]?.style;
      const style = styleSource
        ? {
            filled: styleSource.filled,
            stroked: styleSource.stroked,
            fillColor: styleSource.fillColor,
            strokeColor: styleSource.strokeColor,
            strokeWidth: styleSource.strokeWidth,
            opacity: styleSource.opacity,
          }
        : { filled: true, stroked: false };

      const reconStep = await runAgentJsxStep<ReconstructResult>(
        RECONSTRUCT_JSX,
        {
          regions,
          style,
          layer_name: params.layer_name,
          name: params.name,
        },
        { libraries: BOOLEAN_LIBRARIES, operation: 'path_boolean_reconstruct' },
      );

      if (!reconStep.envelope.ok) {
        return agentStepToToolResult({ ...reconStep.envelope, warnings });
      }

      let deleteSummary: { deleted?: number; warnings?: string[] } | undefined;
      if (params.delete_sources) {
        const allIds = [...params.subject_uuids, ...params.clip_uuids];
        const delStep = await runAgentJsxStep<{ deleted: number; warnings?: string[] }>(
          DELETE_JSX,
          { mcp_ids: allIds },
          { libraries: BOOLEAN_LIBRARIES, operation: 'path_boolean_delete' },
        );
        if (delStep.envelope.ok && delStep.envelope.result) {
          deleteSummary = delStep.envelope.result;
          if (deleteSummary.warnings?.length) warnings.push(...deleteSummary.warnings);
        } else if (!delStep.envelope.ok) {
          warnings.push(
            `Source deletion failed: ${delStep.envelope.error?.message ?? 'unknown error'}`,
          );
        }
      }

      return agentStepToToolResult({
        ok: true,
        result: {
          ...reconStep.envelope.result,
          operation: params.operation,
          deleted_sources: deleteSummary,
        },
        warnings: warnings.length ? warnings : undefined,
      });
    },
  );
}
