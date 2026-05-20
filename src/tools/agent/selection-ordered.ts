import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { coordinateSystemSchema, resolveCoordinateSystem } from '../session.js';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentTool } from './shared.js';

const JSX_BODY = `
var order = (params && params.order) ? params.order : "row-major";
var reverse = (params && params.reverse === true);
var coordSystem = (params && params.coordinate_system) ? params.coordinate_system : "artboard-web";
var sorted = getOrderedSelection(order, reverse);

if (!sorted || sorted.length === 0) {
  writeResultFile(RESULT_PATH, internalOk({
    selectionCount: 0,
    order: order,
    reverse: reverse,
    coordinateSystem: coordSystem,
    items: []
  }, "get_ordered_selection"));
} else {
  var items = [];
  for (var i = 0; i < sorted.length; i++) {
    var item = sorted[i];
    var uuid = ensureUUID(item);
    var abIndex = getArtboardIndexForItem(item);
    var artboardRect = getArtboardRectByIndex(abIndex);
    var bounds = getBounds(item, coordSystem, artboardRect);
    items.push({
      visualIndex: i + 1,
      uuid: uuid,
      zIndex: getZIndex(item),
      type: getItemType(item),
      name: "",
      artboardIndex: abIndex,
      bounds: bounds
    });
    try { items[items.length - 1].name = item.name || ""; } catch (e) {}
  }
  writeResultFile(RESULT_PATH, internalOk({
    selectionCount: sorted.length,
    order: order,
    reverse: reverse,
    coordinateSystem: coordSystem,
    items: items
  }, "get_ordered_selection"));
}
`;

export function register(server: McpServer): void {
  server.registerTool(
    'get_ordered_selection',
    {
      title: 'Get Ordered Selection',
      description:
        'Return the current selection sorted by visual position (row-major: left-to-right, top-to-bottom; ' +
        'column-major: top-to-bottom, left-to-right). Useful for labeling panels A/B/C in reading order.',
      inputSchema: {
        order: z
          .enum(['row-major', 'column-major'])
          .optional()
          .default('row-major')
          .describe('Spatial sort: row-major (L→R, T→B) or column-major (T→B, L→R)'),
        reverse: z
          .boolean()
          .optional()
          .default(false)
          .describe('Reverse the sorted order'),
        coordinate_system: coordinateSystemSchema,
      },
      annotations: TOOL_ANNOTATIONS.get_ordered_selection,
    },
    async (params) =>
      runAgentTool(JSX_BODY, {
        ...params,
        coordinate_system: await resolveCoordinateSystem(params.coordinate_system),
      }, {
        libraries: ['selection'],
        operation: 'get_ordered_selection',
      }),
  );
}
