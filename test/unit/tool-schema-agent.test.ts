import { describe, expect, it } from 'vitest';
import { captureInputSchema } from './helpers/tool-schema.js';
import { register as registerCapturePreview } from '../../src/tools/agent/capture-preview.js';
import { register as registerAssertLayout } from '../../src/tools/agent/assert-layout.js';
import { register as registerExecuteScript } from '../../src/tools/agent/execute-script.js';
import { register as registerExecuteTask } from '../../src/tools/agent/execute-task.js';
import { register as registerQueryItems } from '../../src/tools/agent/query-items.js';
import { register as registerAnalyzeAssets } from '../../src/tools/agent/analyze-assets.js';
import { register as registerJournal } from '../../src/tools/agent/journal.js';
import { register as registerLayerOps } from '../../src/tools/agent/layer-ops.js';
import { register as registerCreateCurve } from '../../src/tools/agent/create-curve.js';
import { register as registerDocument } from '../../src/tools/agent/document.js';
import { register as registerPreflightAgent } from '../../src/tools/agent/preflight-agent.js';
import { register as registerVerifyHypothesis } from '../../src/tools/agent/verify-hypothesis.js';
import { register as registerSpatialQuery } from '../../src/tools/agent/spatial-query.js';
import { register as registerEvaluateFields } from '../../src/tools/agent/evaluate-fields.js';
import { register as registerVlmDomMap } from '../../src/tools/agent/vlm-dom-map.js';
import { register as registerValidateOp } from '../../src/tools/agent/validate-op.js';
import { register as registerApplyStyleBatch } from '../../src/tools/agent/apply-style-batch.js';

describe('agent tool schemas', () => {
  it('capture_preview accepts artboard_index, scale, max_labels, clip_box, show_rulers', () => {
    const schema = captureInputSchema(registerCapturePreview);
    expect(
      schema.parse({
        artboard_index: 0,
        scale: 2,
        max_labels: 10,
        show_rulers: true,
        clip_box: { x: 0, y: 0, width: 100, height: 50 },
      }),
    ).toBeDefined();
  });

  it('execute_script requires script', () => {
    const schema = captureInputSchema(registerExecuteScript);
    expect(() => schema.parse({})).toThrow();
    expect(schema.parse({ script: 'app.activeDocument.name;' })).toBeDefined();
  });

  it('execute_script accepts includes, preview, and auto_tag_ids', () => {
    const schema = captureInputSchema(registerExecuteScript);
    expect(
      schema.safeParse({
        script: 'var x = 1;',
        includes: ['geometry'],
        preview: true,
        final_step: false,
        auto_tag_ids: 'delta',
      }).success,
    ).toBe(true);
  });

  it('execute_task accepts ops batch and options', () => {
    const schema = captureInputSchema(registerExecuteTask);
    expect(
      schema.safeParse({
        ops: [{ task: 'element_create', params: { type: 'rectangle' } }],
        options: { strict: true, journal: true },
        preview: true,
      }).success,
    ).toBe(true);
    expect(schema.safeParse({}).success).toBe(false);
  });

  it('query_items accepts targets, filters, sort, and limit', () => {
    const schema = captureInputSchema(registerQueryItems);
    expect(
      schema.safeParse({
        targets: 'selection',
        filters: { hidden: false },
        sort: 'zOrder',
        limit: 25,
      }).success,
    ).toBe(true);
  });

  it('document accepts create|open|save|close|info payloads', () => {
    const schema = captureInputSchema(registerDocument);
    expect(schema.parse({ action: 'create' })).toBeDefined();
    expect(schema.parse({ action: 'open', file_path: 'C:/test.ai' })).toBeDefined();
    expect(schema.parse({ action: 'save' })).toBeDefined();
    expect(schema.parse({ action: 'close', save_before_close: true })).toBeDefined();
    expect(schema.parse({ action: 'info' })).toBeDefined();
  });

  it('journal_summary accepts optional document_name', () => {
    const schema = captureInputSchema(registerJournal);
    expect(schema.parse({})).toBeDefined();
    expect(schema.parse({ document_name: 'Untitled-1' })).toBeDefined();
  });

  it('journal_replay accepts on_error and from_batch_id', () => {
    const schema = captureInputSchema(registerJournal);
    expect(
      schema.parse({
        on_error: 'strict',
        from_batch_id: 'batch-uuid',
      }),
    ).toBeDefined();
  });

  it('analyze_assets accepts scope', () => {
    const schema = captureInputSchema(registerAnalyzeAssets);
    expect(schema.parse({})).toEqual({ scope: 'document' });
    expect(schema.parse({ scope: 'selection' })).toEqual({ scope: 'selection' });
    expect(schema.parse({ scope: 'Images' })).toEqual({ scope: 'Images' });
  });

  it('apply_style_batch accepts uuids with fill, stroke, and opacity', () => {
    const schema = captureInputSchema(registerApplyStyleBatch);
    expect(
      schema.parse({
        uuids: ['11111111-1111-1111-1111-111111111111'],
        fill: { r: 255, g: 0, b: 0 },
        stroke: { r: 0, g: 0, b: 0, width: 1 },
        opacity: 80,
      }),
    ).toBeDefined();
    expect(
      schema.parse({
        uuids: ['abc'],
        ops: [{ op: 'style_fill', params: { r: 10, g: 20, b: 30 } }],
      }),
    ).toBeDefined();
    expect(schema.safeParse({ uuids: ['x'] }).success).toBe(true);
  });

  it('layer_ops accepts batch layer SOC ops', () => {
    const schema = captureInputSchema(registerLayerOps);
    expect(
      schema.parse({
        ops: [
          { task: 'layer_create', params: { name: 'AgentLayer' } },
          { task: 'layer_lock', params: { name: 'AgentLayer', locked: true } },
          { task: 'layer_show', params: { name: 'AgentLayer', visible: true } },
        ],
      }),
    ).toBeDefined();
  });

  it('create_curve accepts smooth mode with points and tension', () => {
    const schema = captureInputSchema(registerCreateCurve);
    expect(
      schema.parse({
        mode: 'smooth',
        points: [
          [0, 0],
          [50, 80],
          [100, 0],
        ],
        tension: 0.5,
        closed: false,
      }),
    ).toBeDefined();
  });

  it('create_curve accepts arc and rounded_polygon modes', () => {
    const schema = captureInputSchema(registerCreateCurve);
    expect(
      schema.parse({
        mode: 'arc',
        points: [
          [100, 100],
          [140, 100],
        ],
        radius: 40,
      }),
    ).toBeDefined();
    expect(
      schema.parse({
        mode: 'rounded_polygon',
        points: [
          [0, 0],
          [100, 0],
          [100, 80],
        ],
        radius: 12,
      }),
    ).toBeDefined();
  });

  it('preflight_agent accepts artboard_index and max_samples', () => {
    const schema = captureInputSchema(registerPreflightAgent);
    expect(schema.parse({ artboard_index: 0, max_samples: 10 })).toBeDefined();
  });

  it('verify_hypothesis requires hypothesis and target_ids', () => {
    const schema = captureInputSchema(registerVerifyHypothesis);
    expect(() => schema.parse({})).toThrow();
    expect(
      schema.parse({
        hypothesis: 'logo left of title',
        target_ids: ['id-a', 'id-b'],
      }),
    ).toBeDefined();
  });

  it('vlm_dom_map accepts optional preview params', () => {
    const schema = captureInputSchema(registerVlmDomMap);
    expect(schema.parse({ artboard_index: 0, scale: 1, max_labels: 30 })).toBeDefined();
  });

  it('validate_op accepts task and optional params', () => {
    const schema = captureInputSchema(registerValidateOp);
    expect(() => schema.parse({})).toThrow();
    expect(
      schema.parse({
        task: 'element_create',
        params: { template: { type: 'rect', width: 10, height: 10 } },
      }),
    ).toBeDefined();
  });

  it('spatial_query accepts within, nearTo, and outside predicates', () => {
    const schema = captureInputSchema(registerSpatialQuery);
    expect(schema.parse({ within: { x: 0, y: 0, width: 100, height: 80 } })).toBeDefined();
    expect(schema.parse({ outside: { x: 10, y: 10, width: 50, height: 50 } })).toBeDefined();
    expect(schema.parse({ nearTo: { id: 'abc123', radius: 40 } })).toBeDefined();
    expect(
      schema.parse({
        within: { x: 0, y: 0, width: 200, height: 200 },
        nearTo: { id: 'ref1', radius: 25 },
        layer: 'Artwork',
        coord: 'user',
      }),
    ).toBeDefined();
  });

  it('evaluate_fields accepts targets and field descriptors', () => {
    const schema = captureInputSchema(registerEvaluateFields);
    expect(schema.parse({})).toBeDefined();
    expect(
      schema.parse({
        targets: { type: 'selection' },
        fields: {
          index_ratio: { $field: 'index_ratio' },
          position: { $field: 'position' },
        },
      }),
    ).toBeDefined();
  });

  it('assert_layout accepts shorthand assert_count and assert_exists', () => {
    const schema = captureInputSchema(registerAssertLayout);
    expect(
      schema.parse({
        assert_count: { expected: 2 },
        targets: { type: 'selection' },
      }),
    ).toBeDefined();
    expect(schema.parse({ assert_exists: { ids: ['logo_a'] } })).toBeDefined();
  });
});
