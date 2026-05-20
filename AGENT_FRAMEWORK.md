# Illustrator MCP — Agent framework

Guide for agent-mode tools: `execute_script`, `execute_task`, `query_items`, path tools, and VLM preview. For MCP resources, see `extendscript-libraries`, `soc-op-reference`, and `agent-workflow-guide`.

---

## Conditional ops: `when` and `unless`

Use **`when`** or **`unless`** on any `execute_task` op that has **`targets`**. Guards run **after** target resolution (ids, layer, query, spatial `within` / `nearTo`, etc.) and **filter each resolved PageItem** before the handler runs.

### Semantics

| Field | Meaning |
|-------|---------|
| **`when`** | Run the op only on targets where the predicate is **true**. |
| **`unless`** | Run the op only on targets where the predicate is **false** (inverse of `when`). |

Evaluation is **per target**, not per op. If 5 items match `targets` and 2 pass the guard, `targets_resolved` in the batch report is **2** and the handler runs on those 2 only.

Do **not** put both `when` and `unless` on the same op. If both are present, **`when` wins** and a warning is recorded (`'when' takes precedence`).

### Guard shape

Each guard is one object with:

1. **`property`** (required string) — item attribute to read.
2. **Exactly one comparator key** — the expected value for that comparator.

```json
"when": { "property": "width", "gt": 100 }
```

```json
"unless": { "property": "name", "contains": "KEEP" }
```

Invalid guards (missing `property`, no comparator, wrong types) fail the **whole op** with guard error codes (see below). They do **not** silently skip.

### Allowed properties

Read from each target’s bounds or PageItem fields (`ops_core.jsx`):

| Property | Type | Notes |
|----------|------|--------|
| `width`, `height` | number | From `geometricBounds` |
| `left`, `top` | number | From `geometricBounds` |
| `opacity` | number | Item opacity |
| `name` | string | Item name |
| `locked` | boolean | Lock state |
| `typename` | string | e.g. `PathItem`, `TextFrame` |

Unknown property names → op fails with **`G001`** (`G_UNKNOWN_PROPERTY`).

### Comparators

| Comparator | Value type | Use |
|------------|------------|-----|
| `eq`, `neq` | any | Equality |
| `gt`, `gte`, `lt`, `lte` | **number** | Numeric compare (property and expected must be numbers) |
| `contains` | string | Substring on string properties (`name`, `typename`, …) |
| `matches` | string | Regex test (pattern as string) |

Type mismatch (e.g. `gt` on a string) → **`G002`** (`G_INVALID_COMPARATOR`). Malformed guard object → **`G003`** (`G_MALFORMED`).

### When every target is filtered out

The op is **not** an error. The batch marks it:

- `ok: true`
- `skipped: true`
- `data.reason: "guard_filtered"`
- `targets_resolved: 0`

Use this to express optional styling (“only recolor if any item is wide enough”) without failing the batch.

### Combining with spatial targets

Guards apply **after** spatial selection. Typical pattern: narrow region with `targets.type: "spatial"` + `within`, then `when` on geometry:

```json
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
```

All items in the rectangle are candidates; only those with width > 100 are filled.

### Full `execute_task` example

Highlight wide rectangles on a layer, skip items named `KEEP`:

```json
{
  "ops": [
    {
      "task": "style_set_fill",
      "targets": { "type": "layer", "layer": "Icons" },
      "params": { "r": 255, "g": 200, "b": 0 },
      "when": { "property": "width", "gt": 80 }
    },
    {
      "task": "style_set_opacity",
      "targets": { "type": "layer", "layer": "Icons" },
      "params": { "opacity": 40 },
      "unless": { "property": "name", "contains": "KEEP" }
    }
  ],
  "options": { "strict": false }
}
```

### Design notes

- Prefer **`when`** for positive rules (“only PathItems”), **`unless`** for exclusions (“everything except locked”).
- Guards need **targets**; creation ops (`element_create` without targets) ignore `when`/`unless`.
- For complex logic, split into multiple ops or use `execute_script` / `compound` instead of one overloaded guard.
- MCP prompt **`agent-soc-examples`** and resource content in `src/prompts/agent-soc-examples.ts` mirror these patterns.

### Guard error codes

| Code | Name | Typical cause |
|------|------|----------------|
| `G001` | `G_UNKNOWN_PROPERTY` | Bad `property` name or non-PageItem target |
| `G002` | `G_INVALID_COMPARATOR` | e.g. `gt` on `name`, `contains` on a number |
| `G003` | `G_MALFORMED` | Guard not an object, or missing `property` / comparator |

---

## Agent smoke test

Validates core agent MCP tools against a live server process. Illustrator-dependent steps run **only on Windows when `Illustrator.exe` is running**; `list_libraries` always runs offline.

```powershell
cd illustrator-mcp-server
npm run build
npm run test:agent-smoke
```

Or directly:

```powershell
npx tsx scripts/agent-smoke-test.ts
```

### What it checks

| Step | Tool | Requires Illustrator |
|------|------|----------------------|
| Library catalog | `list_libraries` | No |
| Red rectangle via `rectXY` | `execute_script` | Yes |
| `element_create` + `assert_exists` | `execute_task` | Yes |
| Simple `M` / `L` path | `path_import_svg` | Yes |
| Annotated PNG export | `capture_preview` | Yes |
| Cleanup | `close_document` | Yes |

Exit code `0` when all executed steps pass; skipped Illustrator steps do not fail the run.

---

## Related docs

- [CURSOR_SETUP.md](./CURSOR_SETUP.md) — MCP wiring in Cursor
- `src/resources/agent-workflow-guide.ts` — when to use atomic vs script vs SOC
- `src/resources/soc-op-reference.ts` — op name catalog
