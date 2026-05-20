import { z } from 'zod';
import { coordinateSystemSchema } from '../session.js';

/** Re-export for draw/drawing tool input schemas. */
export { coordinateSystemSchema };

export const VECTOR_FIRST_TOOL_HINT =
  'Prefer this over AI image generation for editable vectors. Call get_drawing_guidance for intent-based tool and resource recommendations.';

export const drawingIntentSchema = z
  .enum(['primitive', 'icon', 'layout', 'photo', 'trace', 'procedural'])
  .describe('Drawing intent for get_drawing_guidance routing');

export const recipeIdSchema = z
  .string()
  .min(1)
  .regex(/^[a-z][a-z0-9_]*$/, 'recipe_id must be lowercase snake_case')
  .describe('Shape recipe id (filename without .json under src/recipes/shapes/)');

export const layerNameSchema = z.string().min(1).describe('Target Illustrator layer name');

export const rgbColorSchema = z.object({
  r: z.number().min(0).max(255),
  g: z.number().min(0).max(255),
  b: z.number().min(0).max(255),
});

export const cmykColorSchema = z.object({
  c: z.number().min(0).max(100),
  m: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  k: z.number().min(0).max(100),
});

/** SOC op shape used in execute_task batches (draw tools, recipes). */
export const socOpSchema = z.object({
  task: z.string().describe('SOC op name (e.g. element_create, style_set_fill)'),
  params: z.record(z.string(), z.unknown()).optional(),
  targets: z.record(z.string(), z.unknown()).optional(),
  when: z.unknown().optional(),
  unless: z.unknown().optional(),
});

export const recipeOverridesSchema = z
  .record(z.string(), z.unknown())
  .optional()
  .describe('Override recipe param defaults (merged before template expansion)');

export const recipeExpandContextSchema = z
  .object({
    layer: layerNameSchema.optional(),
    document: z.string().optional().describe('Document name when multi-doc'),
    coordinate_system: coordinateSystemSchema,
  })
  .optional();

export const drawBatchOptionsSchema = z
  .object({
    strict: z.boolean().optional(),
    stopOnError: z.boolean().optional(),
    rollback: z.boolean().optional(),
    snapshot: z.boolean().optional(),
    trace: z.boolean().optional(),
    summaryOnly: z.boolean().optional(),
    journal: z.boolean().optional(),
  })
  .optional();
