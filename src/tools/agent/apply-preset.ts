import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { TOOL_ANNOTATIONS } from './annotations.js';
import { runAgentJsx } from './shared.js';

const APPLY_JSX = `
var params = readParamsFile(PARAMS_PATH);
var result;
if (params.preset_type === "color") {
  result = applyColorPalette(params.preset_name, params.target_ids || []);
} else {
  result = applyLayoutPreset(params.preset_name, params.options || {});
}
writeResultFile(RESULT_PATH, internalOk(result, "apply_preset"));
`;

const LIST_JSX = `
var presets = listPresets();
var paletteNames = [];
for (var k in COLOR_PALETTES) {
  if (COLOR_PALETTES.hasOwnProperty(k)) paletteNames.push(k);
}
writeResultFile(RESULT_PATH, internalOk({ presets: presets, color_palettes: paletteNames }, "list_presets"));
`;

export function register(server: McpServer): void {
  server.registerTool(
    'apply_preset',
    {
      title: 'Apply Preset',
      description: 'Apply COLOR_PALETTES or layout presets from presets.jsx.',
      inputSchema: {
        preset_type: z.enum(['color', 'layout']).default('color'),
        preset_name: z.string(),
        target_ids: z.array(z.string()).optional(),
        options: z.record(z.string(), z.unknown()).optional(),
      },
      annotations: TOOL_ANNOTATIONS.apply_preset,
    },
    async (params) =>
      runAgentJsx(APPLY_JSX, params, {
        libraries: ['polyfills', 'presets', 'targets', 'mcp_id'],
        operation: 'apply_preset',
        activate: true,
      }),
  );

  server.registerTool(
    'list_presets',
    {
      title: 'List Presets',
      description: 'List available color palettes and layout presets.',
      inputSchema: {},
      annotations: TOOL_ANNOTATIONS.list_presets,
    },
    async () =>
      runAgentJsx(LIST_JSX, {}, {
        libraries: ['polyfills', 'presets'],
        operation: 'list_presets',
        activate: false,
      }),
  );
}
