import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { loadLibrarySources } from '../../agent/library-loader.js';
import { formatEnvelope } from '../../errors/envelope.js';
import { executeAgentJsx, formatEnvelopeResult } from '../tool-executor.js';
import { TOOL_ANNOTATIONS } from './annotations.js';

const GEO_IR_INCLUDES = ['geo_ir', 'session'];

const JSX_BODY = `
function _geoAbSOC() {
  var doc = app.activeDocument;
  var idx = doc.artboards.getActiveArtboardIndex();
  var ab = doc.artboards[idx].artboardRect;
  return { left: ab[0], top: ab[1] };
}

function _geoToSOC(x, y, ab) {
  return [x - ab.left, ab.top - y];
}

function _pathItemToIR(item, ab) {
  var pp = item.pathPoints;
  var anchors = [];
  var handles = [];
  var hasHandles = false;

  for (var pi = 0; pi < pp.length; pi++) {
    var pt = pp[pi];
    var anchor = pt.anchor;
    var left = pt.leftDirection;
    var right = pt.rightDirection;
    var anchorSOC = _geoToSOC(anchor[0], anchor[1], ab);
    anchors.push(anchorSOC);

    var dx1 = Math.abs(left[0] - anchor[0]);
    var dy1 = Math.abs(left[1] - anchor[1]);
    var dx2 = Math.abs(right[0] - anchor[0]);
    var dy2 = Math.abs(right[1] - anchor[1]);
    var inH = null;
    var outH = null;
    if (dx1 > 0.01 || dy1 > 0.01) {
      inH = _geoToSOC(left[0], left[1], ab);
      hasHandles = true;
    }
    if (dx2 > 0.01 || dy2 > 0.01) {
      outH = _geoToSOC(right[0], right[1], ab);
      hasHandles = true;
    }

    var ptType = "corner";
    try {
      if (pt.pointType === PointType.SMOOTH) ptType = "smooth";
    } catch (e) {}

    handles.push({ "in": inH, out: outH, type: ptType });
  }

  if (item.closed === true && anchors.length >= 2) {
    var first = anchors[0];
    var last = anchors[anchors.length - 1];
    if (Math.abs(first[0] - last[0]) < 1e-10 && Math.abs(first[1] - last[1]) < 1e-10) {
      anchors.pop();
      handles.pop();
    }
  }

  var meta = { sourceUuid: ensureUUID(item), sourceName: item.name || "" };
  if (hasHandles) {
    return irBezierPath(anchors, handles, item.closed === true, meta);
  }
  return irPath(anchors, item.closed === true, meta);
}

var uuids = params.path_uuids;
if (!uuids || !(uuids instanceof Array) || uuids.length === 0) {
  writeResultFile(RESULT_PATH, internalErr({ message: "path_uuids must be a non-empty array" }, "geo_ir_build"));
} else {
  var ab = _geoAbSOC();
  var pathIRs = [];
  var resolved = [];

  for (var ui = 0; ui < uuids.length; ui++) {
    var uuid = uuids[ui];
    var item = findItemByUUID(uuid);
    if (!item) {
      writeResultFile(RESULT_PATH, internalErr({ message: "Path not found for uuid: " + uuid }, "geo_ir_build"));
      break;
    }
    if (item.typename !== "PathItem") {
      writeResultFile(RESULT_PATH, internalErr({
        message: "geo_ir_build requires PathItem, got " + item.typename + " (uuid: " + uuid + ")"
      }, "geo_ir_build"));
      break;
    }
    pathIRs.push(_pathItemToIR(item, ab));
    resolved.push(uuid);
  }

  if (resolved.length === uuids.length) {
    var ir;
    if (pathIRs.length === 1) {
      ir = pathIRs[0];
    } else {
      ir = irMulti(pathIRs, { sourceUuids: resolved });
    }

    var stashKey = params.stash_key;
    var stashMeta = params.meta || {};
    stashMeta.source = stashMeta.source || "geo_ir_build";
    stashMeta.sourceUuids = resolved;

    var putResult = stashPutIR(stashKey, ir, stashMeta);
    if (!putResult.ok) {
      writeResultFile(RESULT_PATH, internalErr({
        message: "stashPutIR failed: " + (putResult.errors || []).join("; ")
      }, "geo_ir_build"));
    } else {
      writeResultFile(RESULT_PATH, internalOk({
        stash_key: stashKey,
        ir_type: ir.ir,
        path_count: pathIRs.length,
        point_count: irPointCount(ir),
        source_uuids: resolved
      }, "geo_ir_build"));
    }
  }
}
`;

export function register(server: McpServer): void {
  server.registerTool(
    'geo_ir_build',
    {
      title: 'Build Geometry IR from Paths',
      description:
        'Extract Geometry IR from existing PathItems by UUID, validate it, and store in the session stash ' +
        '(stashPutIR) for later reconstruct via element_create_multi_by_ref or execute_task. ' +
        'Coordinates use artboard-relative SOC convention (origin top-left, Y down).',
      inputSchema: {
        path_uuids: z
          .array(z.string().min(1))
          .min(1)
          .describe('UUIDs of PathItems to extract (ie3jp note UUID or @mcp:id)'),
        stash_key: z
          .string()
          .min(1)
          .describe('Session stash key for the IR (namespaced per document by session.jsx)'),
        meta: z
          .record(z.string(), z.unknown())
          .optional()
          .describe('Optional metadata stored with the stash entry'),
      },
      annotations: TOOL_ANNOTATIONS.geo_ir_build,
    },
    async (params) => {
      const raw = await executeAgentJsx(JSX_BODY, params, {
        libraries: GEO_IR_INCLUDES,
        libraryLoader: loadLibrarySources,
        operation: 'geo_ir_build',
        activate: true,
      });
      return formatEnvelopeResult(formatEnvelope(raw, 'geo_ir_build'));
    },
  );
}
