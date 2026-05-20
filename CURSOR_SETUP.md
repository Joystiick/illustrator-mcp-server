# Cursor setup — Illustrator MCP Server (v2.3.0)

Local clone of [ie3jp/illustrator-mcp-server](https://github.com/ie3jp/illustrator-mcp-server) configured for **Cursor** on Windows.

**v2.3.0** adds catalog discovery tools, MCP resources (`illustrator://catalog/*`), workflow packs, and manifest codegen synced to the 500-entry catalog.

**v2.2.0** added the **500-entry tool catalog** (codegen under `src/tools/generated/`) with tiered registration:

| `ILLUSTRATOR_MCP_TOOL_TIER` | Approx. tools |
|-----------------------------|---------------|
| `minimal` | ~80 |
| `standard` (default) | ~200 |
| `full_stable` | ~255 (no jsx stub tools — recommended for agents) |
| `full` | **500+** (catalog + legacy; includes jsx stubs) |

Use `list_tools_catalog`, `search_tools`, and `suggest_next_tool` to browse without loading every schema. Workflows: `list_workflows` → `get_workflow` (`logo_from_sketch`). Set tier in MCP `env` (see below).

```json
"env": {
  "ILLUSTRATOR_MCP_TOOL_TIER": "full_stable"
}
```

**v2.0.0** Agent Framework: SOC libraries + scripting/VLM tools. See [AGENT_FRAMEWORK.md](AGENT_FRAMEWORK.md).

See [AGENT_FRAMEWORK.md](AGENT_FRAMEWORK.md) for `execute_script` / `execute_task`, conditional `when`/`unless` ops, and object ID bridging (`@mcp:id`).

## Prerequisites

| Requirement | Notes |
|-------------|--------|
| **Node.js 20+** | `node -v` — this machine: v22 |
| **Adobe Illustrator CC 2024+** | Tested with Illustrator **2026** on Windows |
| **Illustrator running** | Start Illustrator before using tools (server attaches to the running instance) |

Enable scripting in Illustrator: **Edit → Preferences → Scripting** (allow scripts to run).

## Build

```powershell
cd c:\Users\thi0014\Downloads\illustrator-mcp-server
npm install
npm run build
```

After `git pull`, run `npm install` and `npm run build` again (v2.0.0 copies JSX libraries into `dist/jsx`).

## Cursor MCP config

Project config: [`.cursor/mcp.json`](.cursor/mcp.json)

```json
{
  "mcpServers": {
    "illustrator": {
      "command": "node",
      "args": [
        "c:\\Users\\thi0014\\Downloads\\illustrator-mcp-server\\dist\\index.js"
      ]
    }
  }
}
```

1. Save the file.
2. **Fully quit and restart Cursor** (MCP servers load at startup).
3. Open **Cursor Settings → MCP** and confirm `illustrator` is connected (**~95 tools** when agent tools are fully registered).

If Cursor cannot find `node`, set `command` to the full path from `where.exe node` (e.g. `C:\\Program Files\\nodejs\\node.exe`).

Optional: enable JSON-lines request logging for agent tool calls:

```json
"env": { "ILLUSTRATOR_MCP_REQUEST_LOG": "1" }
```

## Classic vs agent tools

| Layer | Count | When to use |
|-------|-------|-------------|
| **Classic** | 63 | Print preflight, export, named atomic edits (`create_rectangle`, `preflight_check`, …) |
| **Agent framework** | ~36 | Generative layouts, SOC batches, custom ExtendScript, VLM preview loops |

**Agent entry points (prefer these for complex work):**

| Tool | Role |
|------|------|
| `execute_script` | Run ExtendScript with injected libraries (`geometry`, `layout`, …) |
| `execute_task` | SOC batch ops (`element_create`, `style_set_fill`, align, assert, …) |
| `execute_compound` | Multi-step SOC with `$prev` / `$prevAll` ID forwarding |
| `query_items` | Declarative item query (filters, sort, limit) |
| `capture_preview` | Annotated PNG + DOM map for visual verification |
| `path_import_svg` / `path_boolean` | SVG paths and boolean sculpt in Node + JSX |

**Full agent tool inventory** (all modules under `src/tools/agent/`, registration may lag): [AGENT_FRAMEWORK.md](AGENT_FRAMEWORK.md#tool-inventory).

MCP **resources** (not counted as tools): `extendscript-libraries`, `soc-op-reference`, `agent-workflow-guide`, `illustrator://catalog/index`, `illustrator://catalog/workflows`, `illustrator://draw/*`.

MCP **prompts** (prompt picker): `agent-scripting-workflow`, `agent-soc-batch-workflow`, `vlm-grounding-workflow`.

## Verify (Windows smoke test)

With Illustrator running:

```powershell
cd c:\Users\thi0014\Downloads\illustrator-mcp-server
npx tsx scripts/cursor-smoke-test.ts
```

Expected output: all steps OK (`list_fonts`, `create_document`, `get_document_info`, `create_rectangle`, `undo`, `close_document`).

**Agent smoke (optional)** — after build, try in Cursor chat:

1. `list_libraries` — should return manifest library names.
2. `execute_script` — e.g. create a small red rectangle via the `geometry` library.
3. `execute_task` — batch with `element_create` + `assert_exists`.
4. `capture_preview` — annotated artboard PNG when a document is open.

Full upstream E2E suite (optional):

```powershell
npx tsx test/e2e/e2e-test.ts
```

Unit tests (no Illustrator):

```powershell
npm test
```

## Example prompts in Cursor

**Classic (unchanged):**

- "List fonts available in Illustrator"
- "Run a preflight check for print"
- "Create a 400×300 RGB document and add a red rectangle at 50,50"

**Agent framework (v2.0.0):**

| Goal | Example prompt |
|------|----------------|
| Libraries | "Call `list_libraries` and tell me which includes I need for generative fields" |
| Scripting | "Use `execute_script` with `geometry` to draw a 100×100 cyan square at (20,20)" |
| SOC batch + assert | "Use `execute_task` to create three circles in a row, then `assert_exists` on that layer" |
| Smooth curve | "Use `execute_task` with `element_create` type path, `smooth: true`, tension 0.5, for a gentle S-curve" |
| Batch align | "Use `execute_task`: `element_create_batch` for 6 rects, then `align_vertical` middle and `distribute_horizontal` gap 16" |
| Conditional ops | "Use `execute_task` with `style_set_fill` and `when: { property: width, gt: 100 }` on the selection" |
| VLM grounding | "Call `capture_preview` and fix layout using annotation numbers (#1, #2, …)" |
| SVG | "Import with `path_import_svg`: `M 10 10 L 90 10 L 50 90 Z` and blue fill" |
| Query + edit | "`query_items` on layer Artwork pattern `icon_*`, then `execute_task` to set fill red" |
| Boolean | "`path_boolean` subtract hole MCP IDs from the plate (IDs from `query_items`)" |

## Windows / COM notes

- Automation uses **PowerShell COM** (`DoJavaScript`) to run ExtendScript inside Illustrator.
- Modify, export, and agent write tools may **bring Illustrator to the foreground**.
- Corporate PowerShell execution policies can block scripts — allow `powershell.exe` if tools time out.
- Agent tools load large JSX stacks (`SOC_INCLUDES`); first `execute_task` call may take longer than classic tools.
- If COM fails, see troubleshooting below before switching servers.

## Safety

AI can create, modify, and save `.ai` files. Use **Save As** or copies for client work. Always review preflight and export output before print submission. Agent previews are for QA only — not print-ready proofs.

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| MCP server not listed | Restart Cursor; check `.cursor/mcp.json` paths |
| Tool count still ~63 | Run `npm run build`; ensure `src/tools/agent/registry.ts` registers all agent modules; restart Cursor |
| "No document is open" | Open a file or ask the agent to `create_document` / `document` with `action: create` |
| "Application not running" | Launch Illustrator, then retry |
| `execute_script` / `execute_task` timeout | Close dialogs in Illustrator; check PowerShell policy; simplify batch size |
| Unknown library in `includes` | Call `list_libraries` or read MCP resource `extendscript-libraries` |
| Tool timeouts (classic) | Close dialogs; check PowerShell policy |
| Wrong Illustrator version | Say "Use Illustrator 2026" or `set_illustrator_version` |

## Upstream docs

- [README.md](README.md) — overview, gallery, classic tool reference
- [AGENT_FRAMEWORK.md](AGENT_FRAMEWORK.md) — SOC ops, `when`/`unless`, ID bridge
- [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) — jinkeda SOC library attribution
