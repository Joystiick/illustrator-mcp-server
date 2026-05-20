import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

/**
 * SOC batch examples for execute_task — guards, spatial + when/unless.
 * Also exposed as MCP resource `agent-soc-examples` (see resources/registry.ts).
 */
export const AGENT_SOC_EXAMPLES_MARKDOWN = `# SOC examples (execute_task)

Copy patterns into \`execute_task\` \`ops\` arrays. Guards (\`when\` / \`unless\`) filter **after** \`targets\` resolve.

## 1. when — partial apply (wide items only)

Three rects (80pt, 120pt, 200pt wide). Red fill only where \`width > 100\` → 2 targets.

\`\`\`json
{
  "ops": [
    {
      "task": "style_set_fill",
      "targets": { "type": "id", "ids": ["card_narrow", "card_mid", "card_wide"] },
      "params": { "r": 255, "g": 0, "b": 0 },
      "when": { "property": "width", "gt": 100 }
    }
  ]
}
\`\`\`

## 2. unless — exclude by name

Fill everything on the layer **except** items whose name contains \`KEEP\`.

\`\`\`json
{
  "ops": [
    {
      "task": "style_set_fill",
      "targets": { "type": "layer", "layer": "UI" },
      "params": { "r": 255, "g": 0, "b": 0 },
      "unless": { "property": "name", "contains": "KEEP" }
    }
  ]
}
\`\`\`

## 3. typename guard — paths only

\`\`\`json
{
  "ops": [
    {
      "task": "style_set_fill",
      "targets": { "type": "layer", "layer": "Artwork" },
      "params": { "r": 0, "g": 0, "b": 255 },
      "when": { "property": "typename", "contains": "PathItem" }
    }
  ]
}
\`\`\`

## 4. spatial within + when

Region selects candidates; guard keeps only wide shapes.

\`\`\`json
{
  "ops": [
    {
      "task": "style_set_fill",
      "targets": {
        "type": "spatial",
        "within": { "x": 50, "y": 50, "width": 200, "height": 110 },
        "layer": "Highlights"
      },
      "params": { "r": 255, "g": 128, "b": 0 },
      "when": { "property": "width", "gt": 100 }
    }
  ]
}
\`\`\`

## 5. spatial within + unless (protected label)

\`\`\`json
{
  "ops": [
    {
      "task": "style_set_fill",
      "targets": {
        "type": "spatial",
        "within": { "x": 50, "y": 195, "width": 150, "height": 85 },
        "layer": "Highlights"
      },
      "params": { "r": 128, "g": 0, "b": 255 },
      "unless": { "property": "name", "contains": "PROTECT" }
    }
  ]
}
\`\`\`

## 6. All filtered → skipped (not an error)

If no target passes \`when\`, the op returns \`skipped: true\`, \`data.reason: "guard_filtered"\`.

\`\`\`json
{
  "ops": [
    {
      "task": "style_set_fill",
      "targets": { "type": "id", "ids": ["small_a", "small_b"] },
      "params": { "r": 0, "g": 255, "b": 0 },
      "when": { "property": "width", "gt": 500 }
    }
  ]
}
\`\`\`

## 7. Batch: create then conditional style

\`\`\`json
{
  "ops": [
    {
      "task": "element_create",
      "params": {
        "id": "hero",
        "type": "rect",
        "x": 40,
        "y": 40,
        "width": 200,
        "height": 120,
        "layer": "Hero"
      }
    },
    {
      "task": "element_create",
      "params": {
        "id": "badge",
        "type": "rect",
        "x": 260,
        "y": 40,
        "width": 60,
        "height": 60,
        "layer": "Hero"
      }
    },
    {
      "task": "style_set_fill",
      "targets": { "type": "layer", "layer": "Hero" },
      "params": { "r": 255, "g": 180, "b": 0 },
      "when": { "property": "width", "gte": 100 }
    },
    {
      "task": "assert_exists",
      "targets": { "type": "id", "ids": ["hero", "badge"] }
    }
  ],
  "options": { "strict": true }
}
\`\`\`

## Guard reference

| Property | Comparators |
|----------|-------------|
| \`width\`, \`height\`, \`left\`, \`top\`, \`opacity\` | \`eq\`, \`neq\`, \`gt\`, \`gte\`, \`lt\`, \`lte\` |
| \`name\`, \`typename\` | above + \`contains\`, \`matches\` |
| \`locked\` | \`eq\`, \`neq\` |

Errors: \`G001\` unknown property, \`G002\` invalid comparator/types, \`G003\` malformed guard.

See [AGENT_FRAMEWORK.md](../../AGENT_FRAMEWORK.md) for full behavior.
`;

export function register(server: McpServer): void {
  server.registerPrompt(
    'agent-soc-examples',
    {
      description:
        'Copy-paste execute_task SOC examples: when/unless guards, spatial filters, and batch create + assert.',
    },
    () => ({
      messages: [
        {
          role: 'user' as const,
          content: {
            type: 'text' as const,
            text: `Use these SOC batch patterns with \`execute_task\`. Prefer guards over separate queries when one target selector plus a condition is enough.

${AGENT_SOC_EXAMPLES_MARKDOWN}

When executing, call \`execute_task\` with an \`ops\` array. After each batch, check per-op \`targets_resolved\`, \`skipped\`, and \`data.reason\` for guard outcomes.`,
          },
        },
      ],
    }),
  );
}
