import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { VECTOR_DRAWING_POLICY_MARKDOWN } from './vector-drawing-policy.js';
import { DRAWING_DECISION_TREE_MARKDOWN } from './drawing-decision-tree.js';
import { PATH_DRAWING_GUIDE_MARKDOWN } from './path-drawing-guide.js';
import { SHAPE_DRAWING_EXAMPLES_MARKDOWN } from './shape-drawing-examples.js';
import { buildShapeRecipeBookMarkdown } from './shape-recipe-book.js';
import { ILLUSTRATOR_LIMITS_MARKDOWN } from './illustrator-limits.js';

const DRAW_BASE = 'illustrator://draw';

function textResource(text: string, uri: string) {
  return {
    contents: [{ uri, mimeType: 'text/markdown' as const, text }],
  };
}

export const DRAWING_RESOURCE_NAMES = [
  'vector-drawing-policy',
  'drawing-decision-tree',
  'shape-recipe-book',
  'path-drawing-guide',
  'shape-drawing-examples',
  'illustrator-limits',
] as const;

export function registerDrawingResources(server: McpServer): void {
  const policyUri = `${DRAW_BASE}/vector-drawing-policy`;
  server.registerResource(
    'vector-drawing-policy',
    policyUri,
    {
      title: 'Vector drawing policy',
      description: 'Hard rules: vector-first, no AI image gen for editable artwork.',
      mimeType: 'text/markdown',
    },
    () => textResource(VECTOR_DRAWING_POLICY_MARKDOWN, policyUri),
  );

  const treeUri = `${DRAW_BASE}/drawing-decision-tree`;
  server.registerResource(
    'drawing-decision-tree',
    treeUri,
    {
      title: 'Drawing decision tree',
      description: 'Intent → recommended MCP draw tools.',
      mimeType: 'text/markdown',
    },
    () => textResource(DRAWING_DECISION_TREE_MARKDOWN, treeUri),
  );

  const bookUri = `${DRAW_BASE}/shape-recipe-book`;
  server.registerResource(
    'shape-recipe-book',
    bookUri,
    {
      title: 'Shape recipe book',
      description: 'Index of src/recipes/shapes/*.json recipes.',
      mimeType: 'text/markdown',
    },
    () => textResource(buildShapeRecipeBookMarkdown(), bookUri),
  );

  const pathUri = `${DRAW_BASE}/path-drawing-guide`;
  server.registerResource(
    'path-drawing-guide',
    pathUri,
    {
      title: 'Path drawing guide',
      description: 'Paths, SVG import, boolean, offset, simplify.',
      mimeType: 'text/markdown',
    },
    () => textResource(PATH_DRAWING_GUIDE_MARKDOWN, pathUri),
  );

  const examplesUri = `${DRAW_BASE}/shape-drawing-examples`;
  server.registerResource(
    'shape-drawing-examples',
    examplesUri,
    {
      title: 'Shape drawing examples',
      description: 'execute_task examples for stars, badges, booleans.',
      mimeType: 'text/markdown',
    },
    () => textResource(SHAPE_DRAWING_EXAMPLES_MARKDOWN, examplesUri),
  );

  const limitsUri = `${DRAW_BASE}/illustrator-limits`;
  server.registerResource(
    'illustrator-limits',
    limitsUri,
    {
      title: 'Illustrator limits',
      description: 'Feasibility matrix: mesh, live paint, 3D, brushes, stub tools.',
      mimeType: 'text/markdown',
    },
    () => textResource(ILLUSTRATOR_LIMITS_MARKDOWN, limitsUri),
  );
}
