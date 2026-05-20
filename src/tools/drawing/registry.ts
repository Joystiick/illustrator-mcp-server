import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { register as registerGetDrawingGuidance } from './get-drawing-guidance.js';
import { register as registerListDrawingTools } from './list-drawing-tools.js';
import { register as registerListShapeRecipes } from './list-shape-recipes.js';
import { register as registerGetShapeRecipe } from './get-shape-recipe.js';
import { register as registerBuildFromRecipe } from './build-from-recipe.js';
import { register as registerVerifyRecipeBatch } from './verify-recipe-batch.js';
import { register as registerTraceSelection } from './trace-selection.js';
import { register as registerCloneStyleFrom } from './clone-style-from.js';
import { register as registerMeasureShapes } from './measure-shapes.js';
import { register as registerOffsetPath } from './offset-path.js';
import { register as registerSimplifyPath } from './simplify-path.js';
import { register as registerMirrorShapes } from './mirror-shapes.js';
import { register as registerCreateStar } from '../modify/create-star.js';
import { register as registerCreatePolygon } from '../modify/create-polygon.js';
import { register as registerCreateRoundedRectangle } from '../modify/create-rounded-rectangle.js';

export const DRAWING_TOOL_NAMES = [
  'get_drawing_guidance',
  'list_drawing_tools',
  'list_shape_recipes',
  'get_shape_recipe',
  'build_from_recipe',
  'verify_recipe_batch',
  'trace_selection',
  'clone_style_from',
  'measure_shapes',
  'offset_path',
  'simplify_path',
  'mirror_shapes',
  'create_star',
  'create_polygon',
  'create_rounded_rectangle',
] as const;

/** Guidance, recipes, path tools, and drawing atomic parity (Phase 8). */
export function registerDrawingTools(server: McpServer): void {
  registerGetDrawingGuidance(server);
  registerListDrawingTools(server);
  registerListShapeRecipes(server);
  registerGetShapeRecipe(server);
  registerBuildFromRecipe(server);
  registerVerifyRecipeBatch(server);
  registerTraceSelection(server);
  registerCloneStyleFrom(server);
  registerMeasureShapes(server);
  registerOffsetPath(server);
  registerSimplifyPath(server);
  registerMirrorShapes(server);
  registerCreateStar(server);
  registerCreatePolygon(server);
  registerCreateRoundedRectangle(server);
}
