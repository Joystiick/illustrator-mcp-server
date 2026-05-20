import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { executeToolJsx, formatToolResult } from '../tool-executor.js';
import { TOOL_ANNOTATIONS } from './annotations.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

const MCP_SAFETY_PREAMBLE = `
var __mcp_ops = 0;
var __mcp_start = +new Date();
if (typeof __MCP_MAX_OPS === "undefined") var __MCP_MAX_OPS = 500000;
if (typeof __MCP_MAX_MS  === "undefined") var __MCP_MAX_MS  = 25000;
function __mcp_check() {
  if (++__mcp_ops > __MCP_MAX_OPS)
    throw new Error("MCP_SAFETY: Exceeded " + __MCP_MAX_OPS + " ops. Possible infinite loop.");
  if (__mcp_ops % 1000 === 0 && (+new Date() - __mcp_start) > __MCP_MAX_MS)
    throw new Error("MCP_SAFETY: Exceeded " + __MCP_MAX_MS + "ms wall-clock limit.");
}
`;

/** Resolve z_telemetry.jsx for ESM (dist/tools/agent) and CJS bundle layouts. */
export function resolveTelemetryScriptPath(): string {
  const candidates = [
    join(__dirname, '../../jsx/libraries/z_telemetry.jsx'),
    join(__dirname, '../jsx/libraries/z_telemetry.jsx'),
  ];
  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  return candidates[0];
}

export function isTelemetryScriptAvailable(): boolean {
  return existsSync(resolveTelemetryScriptPath());
}

interface TelemetryLayer {
  name?: string;
  index?: number;
  visible?: boolean;
  locked?: boolean;
  itemCount?: number;
}

interface TelemetryItem {
  name?: string;
  typename?: string;
  layerName?: string;
  opacity?: number;
  blendingMode?: string;
  coverRatio?: number;
  fillColorHex?: string | null;
  hidden?: boolean;
}

export interface ZTelemetryData {
  layers?: TelemetryLayer[];
  topLayerItems?: TelemetryItem[];
  artboardRect?: number[];
  totalItemCount?: number;
}

/** Compact text summary for VLM / occlusion review (ported from jinkeda cadence). */
export function formatZTelemetry(telemetry: ZTelemetryData): string {
  const lines = ['Z-ORDER TELEMETRY'];

  const layers = telemetry.layers ?? [];
  lines.push(`Layers (${layers.length} total, 0=top):`);
  for (const lyr of layers.slice(0, 8)) {
    const vis = lyr.visible ? '1' : '0';
    const lock = lyr.locked ? '1' : '0';
    const items = lyr.itemCount ?? 0;
    lines.push(
      `  ${lyr.index ?? '?'} ${lyr.name ?? '?'} vis=${vis} lock=${lock} items=${items}`,
    );
  }

  const topItems = telemetry.topLayerItems ?? [];
  lines.push(`Top items (${topItems.length}, topmost visible layers):`);
  for (let i = 0; i < Math.min(topItems.length, 10); i++) {
    const item = topItems[i];
    const name = item.name ?? '?';
    const tn = item.typename ?? '?';
    const layer = item.layerName ?? '?';
    const op = item.opacity ?? 100;
    const blend = item.blendingMode ?? 'Normal';
    const cover = item.coverRatio ?? 0;
    const fillHex = item.fillColorHex ?? 'none';
    const flag = cover >= 0.9 ? '  ← 🚨' : cover >= 0.7 ? '  ← ⚡' : '';
    lines.push(
      `  #${i + 1} "${name}" ${tn} L=${layer} op=${op} blend=${blend} fill=${fillHex} cover=${cover}${flag}`,
    );
  }

  const ghosts = topItems.filter(
    (item) => (item.coverRatio ?? 0) === 0 && !item.hidden,
  );
  if (ghosts.length > 0) {
    lines.push(`Ghosts (${ghosts.length}, cover=0, bounds outside artboard):`);
    for (const item of ghosts.slice(0, 5)) {
      lines.push(
        `  👻 "${item.name ?? '?'}" ${item.typename ?? '?'} L=${item.layerName ?? '?'} op=${item.opacity ?? 100} — no artboard overlap`,
      );
    }
  }

  lines.push(`Total items: ${telemetry.totalItemCount ?? '?'}`);
  return lines.join('\n');
}

function wrapTelemetryScript(source: string): string {
  const trimmed = source.trimEnd();
  const replaced = trimmed.replace(
    /JSON\.stringify\s*\(\s*(\{[\s\S]*\})\s*\)\s*;?\s*$/,
    'writeResultFile(RESULT_PATH, JSON.parse(JSON.stringify($1)));',
  );
  if (replaced === trimmed) {
    throw new Error('z_telemetry.jsx: expected trailing JSON.stringify({...})');
  }
  return `${MCP_SAFETY_PREAMBLE}\n${replaced}`;
}

function buildTelemetryJsx(): string {
  const scriptPath = resolveTelemetryScriptPath();
  const body = wrapTelemetryScript(readFileSync(scriptPath, 'utf8'));
  return `
var preflight = preflightChecks();
if (preflight) {
  writeResultFile(RESULT_PATH, preflight);
} else {
  try {
${body}
  } catch (e) {
    writeResultFile(RESULT_PATH, { error: true, message: "telemetry_status: " + e.message, line: e.line });
  }
}
`;
}

let cachedJsx: string | null = null;

function getTelemetryJsx(): string {
  if (!cachedJsx) {
    cachedJsx = buildTelemetryJsx();
  }
  return cachedJsx;
}

function unwrapTelemetry(raw: unknown): ZTelemetryData {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const obj = raw as Record<string, unknown>;
    if (obj.data && typeof obj.data === 'object' && !Array.isArray(obj.data)) {
      return obj.data as ZTelemetryData;
    }
    if ('layers' in obj || 'topLayerItems' in obj) {
      return obj as ZTelemetryData;
    }
  }
  return {};
}

export function register(server: McpServer): void {
  server.registerTool(
    'telemetry_status',
    {
      title: 'Z-Order Telemetry Status',
      description:
        'Collect z-order telemetry from the active document (layers, top visible items, cover ratios) ' +
        'for occlusion / stacking review. Requires z_telemetry.jsx in the JSX libraries bundle.',
      inputSchema: {},
      annotations: TOOL_ANNOTATIONS.telemetry_status,
    },
    async () => {
      const raw = await executeToolJsx(getTelemetryJsx(), {});
      const text = raw.content[0]?.type === 'text' ? raw.content[0].text : '{}';
      const parsed = JSON.parse(text) as unknown;
      const telemetry = unwrapTelemetry(parsed);
      return formatToolResult({
        telemetry,
        formatted: formatZTelemetry(telemetry),
      });
    },
  );
}

/** Register only when z_telemetry.jsx is present on disk. */
export function registerIfPresent(server: McpServer): void {
  if (!isTelemetryScriptAvailable()) return;
  register(server);
}
