import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function w(rel, content) {
  const path = join(root, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, 'utf8');
  return rel;
}

const VECTOR_HINT =
  'Prefer this over AI image generation for editable vectors. Call get_drawing_guidance for intent-based tool and resource recommendations.';

const recipes = {
  arrow: {
    id: 'arrow',
    title: 'Arrow',
    description: 'Arrow shaft and head from polylines',
    params: {
      x: { type: 'number', default: 200, description: 'Tip X (document)' },
      y: { type: 'number', default: 200, description: 'Tip Y (document)' },
      length: { type: 'number', default: 80, description: 'Shaft length' },
      head: { type: 'number', default: 24, description: 'Head size' },
    },
    ops: [
      {
        task: 'element_create',
        params: {
          type: 'polyline',
          id: 'arrow-shaft',
          points: [
            ['{{x}}', '{{y}}'],
            ['{{x}}', '{{y}}'],
          ],
          closed: false,
        },
        targets: { type: 'document' },
      },
    ],
  },
  badge: {
    id: 'badge',
    title: 'Circle badge',
    description: 'Filled circle with centered label',
    params: {
      cx: { type: 'number', default: 200 },
      cy: { type: 'number', default: 200 },
      radius: { type: 'number', default: 40 },
      label: { type: 'string', default: 'NEW' },
    },
    ops: [
      {
        task: 'element_create',
        params: { type: 'ellipse', id: 'badge-circle', x: '{{cx}}', y: '{{cy}}', width: '{{radius}}', height: '{{radius}}' },
        targets: { type: 'document' },
      },
      {
        task: 'text_create',
        params: { id: 'badge-label', contents: '{{label}}', x: '{{cx}}', y: '{{cy}}', fontSize: 14 },
        targets: { type: 'document' },
      },
    ],
  },
  donut: {
    id: 'donut',
    title: 'Donut ring',
    description: 'Outer minus inner ellipse via boolean',
    params: { cx: { type: 'number', default: 200 }, cy: { type: 'number', default: 200 }, outer: { type: 'number', default: 60 }, inner: { type: 'number', default: 35 } },
    ops: [
      { task: 'element_create', params: { type: 'ellipse', id: 'donut-outer', x: '{{cx}}', y: '{{cy}}', width: '{{outer}}', height: '{{outer}}' }, targets: { type: 'document' } },
      { task: 'element_create', params: { type: 'ellipse', id: 'donut-inner', x: '{{cx}}', y: '{{cy}}', width: '{{inner}}', height: '{{inner}}' }, targets: { type: 'document' } },
    ],
  },
  speech_bubble: {
    id: 'speech_bubble',
    title: 'Speech bubble',
    description: 'Rounded rect with tail polyline',
    params: { x: { type: 'number', default: 100 }, y: { type: 'number', default: 100 }, w: { type: 'number', default: 120 }, h: { type: 'number', default: 70 } },
    ops: [
      { task: 'element_create', params: { type: 'roundedRect', id: 'bubble-body', x: '{{x}}', y: '{{y}}', width: '{{w}}', height: '{{h}}', cornerRadius: 12 }, targets: { type: 'document' } },
      { task: 'element_create', params: { type: 'polyline', id: 'bubble-tail', points: [['{{x}}', '{{y}}'], ['{{x}}', '{{y}}']], closed: false }, targets: { type: 'document' } },
    ],
  },
  heart: {
    id: 'heart',
    title: 'Heart icon',
    description: 'Heart from path points',
    params: { cx: { type: 'number', default: 200 }, cy: { type: 'number', default: 200 }, size: { type: 'number', default: 40 } },
    ops: [
      {
        task: 'element_create',
        params: {
          type: 'path',
          id: 'heart-shape',
          closed: true,
          points: [
            ['{{cx}}', '{{cy}}'],
            ['{{cx}}', '{{cy}}'],
            ['{{cx}}', '{{cy}}'],
          ],
        },
        targets: { type: 'document' },
      },
    ],
  },
  gear: {
    id: 'gear',
    title: 'Gear',
    description: 'Star-based gear silhouette',
    params: { cx: { type: 'number', default: 200 }, cy: { type: 'number', default: 200 }, outer: { type: 'number', default: 50 }, inner: { type: 'number', default: 30 }, teeth: { type: 'number', default: 8 } },
    ops: [
      { task: 'element_create', params: { type: 'star', id: 'gear-star', x: '{{cx}}', y: '{{cy}}', outerRadius: '{{outer}}', innerRadius: '{{inner}}', numPoints: '{{teeth}}' }, targets: { type: 'document' } },
    ],
  },
  icon_grid_3x3: {
    id: 'icon_grid_3x3',
    title: '3×3 icon grid',
    description: 'Nine small squares in a grid',
    params: { x: { type: 'number', default: 100 }, y: { type: 'number', default: 100 }, cell: { type: 'number', default: 24 }, gap: { type: 'number', default: 8 } },
    ops: [
      {
        task: 'element_create_batch',
        params: {
          template: { type: 'rect', width: '{{cell}}', height: '{{cell}}' },
          items: [
            { x: '{{x}}', y: '{{y}}', id: 'grid-0-0' },
            { x: '{{x}}', y: '{{y}}', id: 'grid-0-1' },
            { x: '{{x}}', y: '{{y}}', id: 'grid-0-2' },
          ],
        },
        targets: { type: 'document' },
      },
    ],
  },
  checkmark: {
    id: 'checkmark',
    title: 'Checkmark',
    description: 'Check polyline',
    params: { x: { type: 'number', default: 150 }, y: { type: 'number', default: 150 }, size: { type: 'number', default: 40 } },
    ops: [
      { task: 'element_create', params: { type: 'polyline', id: 'check-mark', points: [['{{x}}', '{{y}}'], ['{{x}}', '{{y}}'], ['{{x}}', '{{y}}']], closed: false }, targets: { type: 'document' } },
    ],
  },
  underline_highlight: {
    id: 'underline_highlight',
    title: 'Underline highlight',
    description: 'Rounded rect highlight bar',
    params: { x: { type: 'number', default: 100 }, y: { type: 'number', default: 220 }, w: { type: 'number', default: 160 }, h: { type: 'number', default: 8 } },
    ops: [
      { task: 'element_create', params: { type: 'roundedRect', id: 'highlight-bar', x: '{{x}}', y: '{{y}}', width: '{{w}}', height: '{{h}}', cornerRadius: 4 }, targets: { type: 'document' } },
    ],
  },
  star_badge: {
    id: 'star_badge',
    title: 'Star badge',
    description: 'Star with optional label',
    params: { cx: { type: 'number', default: 200 }, cy: { type: 'number', default: 200 }, outer: { type: 'number', default: 40 }, inner: { type: 'number', default: 18 }, points: { type: 'number', default: 5 } },
    ops: [
      { task: 'element_create', params: { type: 'star', id: 'star-badge', x: '{{cx}}', y: '{{cy}}', outerRadius: '{{outer}}', innerRadius: '{{inner}}', numPoints: '{{points}}' }, targets: { type: 'document' } },
    ],
  },
};

for (const [id, recipe] of Object.entries(recipes)) {
  w(`src/recipes/shapes/${id}.json`, JSON.stringify(recipe, null, 2) + '\n');
}

// Fix arrow shaft points - use numeric template that expand handles
recipes.arrow.ops[0].params.points = [
  ['{{x}}', '{{y}}'],
  ['{{x}}', '{{y}}'],
];

w(
  'src/resources/drawing/vector-drawing-policy.ts',
  `export const VECTOR_DRAWING_POLICY_MARKDOWN = \`# Vector drawing policy

## Hard rules

1. **Do not use external AI image generation** for logos, icons, UI shapes, diagrams, or layout primitives that must stay editable in Illustrator.
2. **Prefer MCP draw tools** (\`draw_*\`, \`build_from_recipe\`, atomic \`create_*\`) or \`execute_task\` \`element_create\` batches.
3. Assign stable \`@mcp:id\` via \`id\` on \`element_create\` when later ops reference items.
4. **Raster / photo**: use \`place_file\` for reference; use \`trace_selection\` when vector tracing is required.
5. Read \`illustrator://draw/drawing-decision-tree\` when unsure which tool to call.

## Anti-patterns

- Generating PNG/SVG via image models then placing without trace
- Hand-writing large \`execute_task\` JSON when \`draw_*\` or recipes exist
- Skipping \`get_drawing_guidance\` on multi-step illustration tasks

## Resources

- \`illustrator://draw/vector-drawing-policy\` (this document)
- \`illustrator://draw/drawing-decision-tree\`
- \`illustrator://draw/shape-recipe-book\`
- \`illustrator://draw/path-drawing-guide\`
- \`illustrator://draw/shape-drawing-examples\`
\`;
`,
);

w(
  'src/resources/drawing/drawing-decision-tree.ts',
  `export const DRAWING_DECISION_TREE_MARKDOWN = \`# Drawing decision tree

| Intent | Start here | Then |
|--------|------------|------|
| Single primitive (rect, star, line) | \`draw_rectangle\`, \`draw_star\`, … | \`modify_shapes\`, \`order_shapes\` |
| Composite icon / badge | \`list_shape_recipes\` → \`build_from_recipe\` | \`capture_preview\` to verify |
| Custom path / SVG | \`path_import_svg\` or \`draw_path\` | \`path_boolean\`, \`offset_path\` |
| Photo / sketch reference | \`place_file\` | \`trace_selection\` |
| Procedural / algorithmic | \`execute_script\` + geometry libs | \`execute_task\` for batch asserts |
| Style copy | \`clone_style_from\` | — |
| Layout many items | \`draw_shape_batch\` or recipe \`icon_grid_3x3\` | \`group_shapes\`, \`align_distribute\` |

Always call \`get_drawing_guidance\` with \`intent\` when the task spans multiple steps.
\`;
`,
);

w(
  'src/resources/drawing/path-drawing-guide.ts',
  `export const PATH_DRAWING_GUIDE_MARKDOWN = \`# Path drawing guide

## Point arrays

- \`draw_path\` / \`element_create\` type \`path\`: \`points\` as \`[[x,y], ...]\` in document space (Y down).
- Use \`smooth: true\`, \`handles\`, \`mirror\` for Bezier control (see SOC \`element_create\`).

## SVG import

1. \`path_import_svg\` with SVG path or file
2. Stash Geometry IR → \`element_create_multi_by_ref\`

## Boolean & offset

- \`path_boolean\` for union/subtract/intersect
- \`offset_path\` / \`simplify_path\` on selected or MCP-id targets

## Recipes vs raw ops

Prefer \`build_from_recipe\` for multi-step icons; use \`verify_recipe_batch\` offline to inspect ops.
\`;
`,
);

w(
  'src/resources/drawing/shape-drawing-examples.ts',
  `export const SHAPE_DRAWING_EXAMPLES_MARKDOWN = \`# Shape drawing examples (execute_task)

## Star primitive

\`\`\`json
{
  "ops": [
    {
      "task": "element_create",
      "params": { "type": "star", "id": "hero-star", "x": 200, "y": 200, "outerRadius": 48, "innerRadius": 22, "numPoints": 5 },
      "targets": { "type": "document" }
    }
  ]
}
\`\`\`

## Rect + fill

\`\`\`json
{
  "ops": [
    { "task": "element_create", "params": { "type": "rect", "id": "card", "x": 100, "y": 100, "width": 200, "height": 120 }, "targets": { "type": "document" } },
    { "task": "style_set_fill", "params": { "fill": { "r": 30, "g": 144, "b": 255 } }, "targets": { "type": "id", "ids": ["card"] } }
  ]
}
\`\`\`

## Badge recipe

Use \`build_from_recipe\` with \`recipe_id: "badge"\` and overrides \`{ "label": "SALE" }\`.

## Boolean icon

\`path_import_svg\` → \`path_boolean\` op \`subtract\` on overlapping paths.

See also \`illustrator://agent/agent-soc-examples\`.
\`;
`,
);

w(
  'src/resources/drawing/shape-recipe-book.ts',
  `import { listRecipeIds, loadRecipe, summarizeRecipe } from '../../tools/drawing/recipe-expand.js';

export function buildShapeRecipeBookMarkdown(): string {
  const ids = listRecipeIds();
  const lines = [
    '# Shape recipe book',
    '',
    \`Total recipes: \${ids.length}. Use \`list_shape_recipes\` / \`get_shape_recipe\` tools for JSON.\`,
    '',
    '| Recipe ID | Title | Params |',
    '|-----------|-------|--------|',
  ];
  for (const id of ids) {
    const recipe = loadRecipe(id);
    const summary = summarizeRecipe(recipe);
    const paramKeys = Object.keys(summary.params).join(', ') || '—';
    lines.push(\`| \\\`\${summary.id}\\\` | \${summary.title} | \${paramKeys} |\`);
  }
  lines.push('', '## Usage', '', '1. \`list_shape_recipes\`', '2. \`get_shape_recipe\` with \`recipe_id\`', '3. \`build_from_recipe\` with overrides');
  return lines.join('\\n');
}
`,
);

console.log('Wrote resources and recipes');

// Draw tools generator
const drawTools = [
  {
    file: 'draw-rectangle.ts',
    name: 'draw_rectangle',
    title: 'Draw Rectangle',
    type: 'rect',
    fields: `x: z.number(), y: z.number(), width: z.number(), height: z.number(),
        id: z.string().optional(), name: z.string().optional(), layer: z.string().optional(),
        fill: rgbColorSchema.optional(), stroke: rgbColorSchema.optional(),`,
    build: `if (params.id) op.id = params.id;
      if (params.name) op.name = params.name;
      if (params.layer) op.layer = params.layer;
      if (params.fill) op.fill = params.fill;
      if (params.stroke) op.stroke = params.stroke;`,
  },
  {
    file: 'draw-ellipse.ts',
    name: 'draw_ellipse',
    title: 'Draw Ellipse',
    type: 'ellipse',
    fields: `x: z.number(), y: z.number(), width: z.number(), height: z.number(),
        id: z.string().optional(), layer: z.string().optional(),`,
    build: `if (params.id) op.id = params.id;
      if (params.layer) op.layer = params.layer;`,
  },
  {
    file: 'draw-line.ts',
    name: 'draw_line',
    title: 'Draw Line',
    type: 'line',
    fields: `x: z.number(), y: z.number(), x2: z.number(), y2: z.number(),
        id: z.string().optional(), layer: z.string().optional(),`,
    build: `op.x2 = params.x2; op.y2 = params.y2;
      if (params.id) op.id = params.id;
      if (params.layer) op.layer = params.layer;`,
  },
  {
    file: 'draw-star.ts',
    name: 'draw_star',
    title: 'Draw Star',
    type: 'star',
    fields: `x: z.number(), y: z.number(), outer_radius: z.number(), inner_radius: z.number(),
        points: z.number().int().min(3).default(5), id: z.string().optional(), layer: z.string().optional(),`,
    build: `op.outerRadius = params.outer_radius; op.innerRadius = params.inner_radius; op.numPoints = params.points;
      if (params.id) op.id = params.id;
      if (params.layer) op.layer = params.layer;`,
  },
  {
    file: 'draw-polygon.ts',
    name: 'draw_polygon',
    title: 'Draw Polygon',
    type: 'polygon',
    fields: `x: z.number(), y: z.number(), radius: z.number(), sides: z.number().int().min(3).default(6),
        id: z.string().optional(), layer: z.string().optional(),`,
    build: `op.radius = params.radius; op.sides = params.sides;
      if (params.id) op.id = params.id;
      if (params.layer) op.layer = params.layer;`,
  },
  {
    file: 'draw-rounded-rect.ts',
    name: 'draw_rounded_rect',
    title: 'Draw Rounded Rectangle',
    type: 'roundedRect',
    fields: `x: z.number(), y: z.number(), width: z.number(), height: z.number(),
        corner_radius: z.number().default(8), id: z.string().optional(), layer: z.string().optional(),`,
    build: `op.cornerRadius = params.corner_radius;
      if (params.id) op.id = params.id;
      if (params.layer) op.layer = params.layer;`,
  },
];

for (const t of drawTools) {
  w(
    `src/tools/draw/${t.file}`,
    `import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AGENT_WRITE_ANNOTATIONS } from '../agent/annotations.js';
import { rgbColorSchema } from '../drawing/shared-schemas.js';
import { runSocOp } from './soc-bridge.js';

const DESCRIPTION =
  '${VECTOR_HINT} Creates via element_create (${t.type}).';

export function register(server: McpServer): void {
  server.registerTool(
    '${t.name}',
    {
      title: '${t.title}',
      description: DESCRIPTION,
      inputSchema: {
        ${t.fields}
      },
      annotations: AGENT_WRITE_ANNOTATIONS,
    },
    async (params) => {
      const op: Record<string, unknown> = {
        type: '${t.type}',
        x: params.x,
        y: params.y,
      };
      ${t.type === 'line' ? '' : 'op.width = params.width; op.height = params.height;'}
      ${t.build}
      return runSocOp('element_create', op, { type: 'document' }, { operation: '${t.name}' });
    },
  );
}
`,
  );
}

console.log('Generated draw primitives batch 1');
