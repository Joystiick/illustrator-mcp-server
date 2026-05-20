import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { coerceBoolean } from '../modify/shared.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { coordinateSystemSchema, resolveCoordinateSystem } from '../session.js';
import { runAgentJsx } from './shared.js';

/**
 * place_file — jinkeda-style superset of place_image (link/embed, sizing, Image Trace).
 * Trace JSX adapted from jinkeda Illustrator_MCP templates (TRACE_PLACED_IMAGE).
 */
const PLACE_FILE_JSX = `
    var doc = app.activeDocument;
    var filePath = params.file_path;
    var imgFile = new File(filePath);
    if (!imgFile.exists) {
      writeResultFile(RESULT_PATH, internalErr(new Error("File not found: " + filePath), "place_file"));
    } else {
      var coordSystem = params.coordinate_system || "artboard-web";
      var abRect = (coordSystem === "artboard-web") ? getActiveArtboardRect() : null;
      var targetLayer = resolveTargetLayer(doc, params.layer_name);

      var placed = targetLayer.placedItems.add();
      placed.file = imgFile;

      if (typeof params.x === "number" && typeof params.y === "number") {
        var pos = webToAiPoint(params.x, params.y, coordSystem, abRect);
        placed.left = pos[0];
        placed.top = pos[1];
      }

      var resultItem = placed;
      var placementType = "linked";
      var traceMarker = null;
      var traceWarnings = [];

      if (params.trace === true) {
        traceMarker = "@mcp:trace_target=" + (new Date()).getTime();
        placed.note = traceMarker;
      }

      if (typeof params.width === "number") {
        resultItem.width = params.width;
      }
      if (typeof params.height === "number") {
        resultItem.height = params.height;
      }

      var embedFailed = false;
      if (params.embed === true && params.trace !== true) {
        var embedTag = "__place_file_embed_" + (new Date()).getTime();
        placed.name = embedTag;
        placed.embed();
        var foundEmbedded = false;
        for (var ri = 0; ri < doc.rasterItems.length; ri++) {
          if (doc.rasterItems[ri].name === embedTag) {
            resultItem = doc.rasterItems[ri];
            foundEmbedded = true;
            break;
          }
        }
        if (!foundEmbedded) {
          embedFailed = true;
          writeResultFile(RESULT_PATH, internalErr(
            new Error("embed() succeeded but resulting RasterItem could not be found"),
            "place_file"
          ));
        } else {
          resultItem.name = "";
          placementType = "embedded";
        }
      }

      if (!embedFailed && params.trace === true) {
        var traceTarget = resultItem;
        if (traceTarget.typename === "PlacedItem") {
          var traceEmbedTag = "__place_file_trace_embed_" + traceMarker;
          traceTarget.name = traceEmbedTag;
          traceTarget.embed();
          traceTarget = null;
          for (var tri = 0; tri < doc.rasterItems.length; tri++) {
            if (doc.rasterItems[tri].name === traceEmbedTag) {
              traceTarget = doc.rasterItems[tri];
              traceTarget.name = "";
              break;
            }
          }
          if (!traceTarget) {
            writeResultFile(RESULT_PATH, internalErr(
              new Error("Could not find raster item after embed for trace"),
              "place_file"
            ));
          }
        }

        if (traceTarget) {
          if (traceTarget.note !== traceMarker) {
            traceTarget.note = traceMarker;
          }
          doc.selection = null;
          traceTarget.selected = true;
          var plugin = traceTarget.trace();
          var presetName = params.trace_preset || null;
          if (presetName) {
            try {
              plugin.tracing.tracingOptions.loadFromPreset(presetName);
            } catch (pe) {
              traceWarnings.push("Preset not found: " + presetName + "; using default");
            }
          }
          app.redraw();

          var expand = params.trace_expand !== false;
          if (expand) {
            var group = null;
            var maxRetries = 20;
            for (var tr = 0; tr < maxRetries; tr++) {
              __mcp_check();
              try {
                group = plugin.tracing.expandTracing();
                break;
              } catch (tex) {
                $$.sleep(500);
                app.redraw();
              }
            }
            if (!group) {
              embedFailed = true;
              writeResultFile(RESULT_PATH, internalErr(
                new Error("expandTracing() failed after " + maxRetries + " retries"),
                "place_file"
              ));
            } else {
              var traceId = "trace:" + String(traceMarker).replace("@mcp:trace_target=", "");
              group.note = "@mcp:id=" + traceId;
              group.name = "traced_group";
              resultItem = group;
              placementType = "traced_expanded";
              if (group.pageItems.length > 2000) {
                traceWarnings.push("High complexity: " + group.pageItems.length + " items");
              }
            }
          } else {
            resultItem = plugin;
            placementType = "traced_live";
          }
          doc.selection = null;
        }
      }

      if (!embedFailed) {
        var uuid = ensureUUID(resultItem);
        var bounds = resultItem.geometricBounds;
        var widthPt = bounds[2] - bounds[0];
        var heightPt = -(bounds[3] - bounds[1]);
        if (widthPt < 0) widthPt = -widthPt;
        if (heightPt < 0) heightPt = -heightPt;

        writeResultFile(RESULT_PATH, internalOk({
          uuid: uuid,
          coordinateSystem: coordSystem,
          type: placementType,
          filePath: filePath,
          widthPt: widthPt,
          heightPt: heightPt,
          trace_marker: traceMarker,
          trace_warnings: traceWarnings,
          verified: verifyItem(resultItem, coordSystem, abRect)
        }, "place_file"));
      }
    }
`;

export function register(server: McpServer): void {
  server.registerTool(
    'place_file',
    {
      title: 'Place File',
      description:
        'Place an external file (PNG, JPG, EPS, AI, PDF, etc.) with optional size, embed, or Image Trace vectorization. Superset of place_image for agent workflows.',
      inputSchema: {
        file_path: z.string().describe('Absolute path to the file'),
        x: z.number().optional().describe('X position'),
        y: z.number().optional().describe('Y position'),
        width: z.number().optional().describe('Target width in points'),
        height: z.number().optional().describe('Target height in points'),
        embed: coerceBoolean
          .optional()
          .default(false)
          .describe('Embed as raster (default: linked placement)'),
        trace: coerceBoolean
          .optional()
          .default(false)
          .describe('Image Trace to vectors after placement'),
        trace_preset: z
          .string()
          .optional()
          .describe(
            'Image Trace preset name (e.g. "6 Colors", "Black and White Logo"). Omit for Illustrator default.',
          ),
        trace_expand: coerceBoolean
          .optional()
          .default(true)
          .describe('Expand traced art to editable paths (default true)'),
        layer_name: z.string().optional().describe('Target layer name'),
        coordinate_system: coordinateSystemSchema,
      },
      annotations: TOOL_ANNOTATIONS.place_file,
    },
    async (params) => {
      const resolved = {
        ...params,
        coordinate_system: await resolveCoordinateSystem(params.coordinate_system),
      };
      return runAgentJsx(PLACE_FILE_JSX, resolved, {
        libraries: [],
        operation: 'place_file',
        activate: true,
      });
    },
  );
}
