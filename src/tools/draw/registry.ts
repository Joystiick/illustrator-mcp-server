import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { register as registerDrawRectangle } from './draw-rectangle.js';
import { register as registerDrawEllipse } from './draw-ellipse.js';
import { register as registerDrawLine } from './draw-line.js';
import { register as registerDrawStar } from './draw-star.js';
import { register as registerDrawPolygon } from './draw-polygon.js';
import { register as registerDrawRoundedRect } from './draw-rounded-rect.js';
import { register as registerDrawPolyline } from './draw-polyline.js';
import { register as registerDrawPath } from './draw-path.js';
import { register as registerDrawText } from './draw-text.js';
import { register as registerDrawShapeBatch } from './draw-shape-batch.js';
import { register as registerModifyShapes } from './modify-shapes.js';
import { register as registerGroupShapes } from './group-shapes.js';
import { register as registerUngroupShapes } from './ungroup-shapes.js';
import { register as registerOrderShapes } from './order-shapes.js';

export const DRAW_TOOL_NAMES = [
  'draw_rectangle',
  'draw_ellipse',
  'draw_line',
  'draw_star',
  'draw_polygon',
  'draw_rounded_rect',
  'draw_polyline',
  'draw_path',
  'draw_text',
  'draw_shape_batch',
  'modify_shapes',
  'group_shapes',
  'ungroup_shapes',
  'order_shapes',
] as const;

export function registerDrawTools(server: McpServer): void {
  registerDrawRectangle(server);
  registerDrawEllipse(server);
  registerDrawLine(server);
  registerDrawStar(server);
  registerDrawPolygon(server);
  registerDrawRoundedRect(server);
  registerDrawPolyline(server);
  registerDrawPath(server);
  registerDrawText(server);
  registerDrawShapeBatch(server);
  registerModifyShapes(server);
  registerGroupShapes(server);
  registerUngroupShapes(server);
  registerOrderShapes(server);
}
