import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { coordinateSystemSchema, resolveCoordinateSystem } from '../session.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const CONTEXT_JSX = `
    var scope = params.scope || "full";
    var maxDepth = (params.depth !== undefined) ? params.depth : 999;
    var coordSystem = params.coordinate_system || "artboard-web";
    var doc = app.activeDocument;
    var data = { scope: scope, coordinateSystem: coordSystem };

    function buildDocumentInfo() {
      var fileName = doc.name;
      var filePath = "";
      try { filePath = doc.fullName.fsName; } catch (e) { filePath = ""; }

      var colorMode = "unknown";
      if (doc.documentColorSpace === DocumentColorSpace.CMYK) colorMode = "CMYK";
      else if (doc.documentColorSpace === DocumentColorSpace.RGB) colorMode = "RGB";

      var colorProfile = "";
      try { colorProfile = doc.colorProfileName; } catch (e) {}

      return {
        fileName: fileName,
        filePath: filePath,
        width: doc.width,
        height: doc.height,
        colorMode: colorMode,
        colorProfile: colorProfile,
        artboardCount: doc.artboards.length
      };
    }

    function buildArtboards() {
      var artboards = [];
      var activeIdx = doc.artboards.getActiveArtboardIndex();
      for (var i = 0; i < doc.artboards.length; i++) {
        var ab = doc.artboards[i];
        var rect = ab.artboardRect;
        var w = rect[2] - rect[0];
        var h = rect[1] - rect[3];
        var info = {
          index: i,
          name: ab.name,
          bounds: { left: rect[0], top: rect[1], right: rect[2], bottom: rect[3] },
          width: w,
          height: h,
          active: i === activeIdx
        };
        if (coordSystem === "artboard-web") {
          info.position = { x: 0, y: 0 };
          info.rawPosition = { x: rect[0], y: -rect[1] };
        } else {
          info.position = { x: rect[0], y: rect[1] };
        }
        artboards.push(info);
      }
      return artboards;
    }

    function traverseItems(container, currentDepth) {
      var children = [];
      if (currentDepth >= maxDepth) return children;
      for (var i = 0; i < container.pageItems.length; i++) {
        var item = container.pageItems[i];
        var itemType = getItemType(item);
        var abRect = getArtboardRectByIndex(getArtboardIndexForItem(item));
        var child = {
          uuid: ensureUUID(item),
          name: "",
          type: itemType,
          zIndex: getZIndex(item),
          bounds: getBounds(item, coordSystem, abRect)
        };
        try { child.name = item.name || ""; } catch (e) {}
        if (itemType === "group") {
          try { child.children = traverseItems(item, currentDepth + 1); }
          catch (e) { child.children = []; }
        }
        children.push(child);
      }
      return children;
    }

    function traverseLayer(layer, currentDepth) {
      var info = {
        name: layer.name,
        visible: layer.visible,
        locked: layer.locked,
        zIndex: 0,
        children: []
      };
      try { info.zIndex = layer.zOrderPosition; } catch (e) {}
      if (currentDepth < maxDepth) {
        info.children = traverseItems(layer, currentDepth);
        for (var s = 0; s < layer.layers.length; s++) {
          info.children.push(traverseLayer(layer.layers[s], currentDepth + 1));
        }
      }
      return info;
    }

    function buildLayerTree() {
      var layers = [];
      for (var i = 0; i < doc.layers.length; i++) {
        layers.push(traverseLayer(doc.layers[i], 0));
      }
      return layers;
    }

    function buildSelection() {
      var sel = doc.selection;
      if (!sel || sel.length === 0) {
        return { selectionCount: 0, items: [] };
      }
      var items = [];
      for (var i = 0; i < sel.length; i++) {
        var item = sel[i];
        var abIndex = getArtboardIndexForItem(item);
        var abRect = getArtboardRectByIndex(abIndex);
        var info = {
          uuid: ensureUUID(item),
          zIndex: getZIndex(item),
          type: getItemType(item),
          name: "",
          artboardIndex: abIndex,
          bounds: getBounds(item, coordSystem, abRect),
          locked: false,
          hidden: false
        };
        try { info.name = item.name || ""; } catch (e) {}
        try { info.locked = item.locked; } catch (e) {}
        try { info.hidden = item.hidden; } catch (e) {}
        items.push(info);
      }
      return { selectionCount: sel.length, items: items };
    }

    if (scope === "document" || scope === "full") {
      data.document = buildDocumentInfo();
      data.artboards = buildArtboards();
      data.layers = buildLayerTree();
    }
    if (scope === "selection" || scope === "full") {
      data.selection = buildSelection();
    }
    if (scope === "selection") {
      data.document = buildDocumentInfo();
    }

    writeResultFile(RESULT_PATH, internalOk(data, "get_document_context"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'get_document_context',
    {
      title: 'Get Document Context',
      description:
        'Unified document context: metadata, layer tree, selection, and artboard bounds in one envelope',
      inputSchema: {
        scope: z
          .enum(['document', 'selection', 'full'])
          .optional()
          .default('full')
          .describe('document | selection | full'),
        depth: z.number().optional().describe('Max layer tree depth'),
        coordinate_system: coordinateSystemSchema,
      },
      annotations: TOOL_ANNOTATIONS.get_document_context,
    },
    async (params) => {
      const resolvedParams = {
        ...params,
        coordinate_system: await resolveCoordinateSystem(params.coordinate_system),
      };
      return runAgentJsx(CONTEXT_JSX, resolvedParams, {
        libraries: [],
        operation: 'get_document_context',
        activate: true,
      });
    },
  );
}
