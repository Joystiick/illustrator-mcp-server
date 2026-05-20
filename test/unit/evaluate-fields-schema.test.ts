import { describe, expect, it } from 'vitest';
import { captureInputSchema } from './helpers/tool-schema.js';
import { register as registerEvaluateFields } from '../../src/tools/agent/evaluate-fields.js';

describe('evaluate_fields schema', () => {
  it('accepts empty payload and custom field descriptors', () => {
    const schema = captureInputSchema(registerEvaluateFields);
    expect(schema.parse({})).toBeDefined();
    expect(
      schema.parse({
        targets: { type: 'selection' },
        fields: {
          index_ratio: { $field: 'index_ratio', min: 0, max: 1 },
          position: { $field: 'position' },
          noise: { $field: 'noise', seed: 42 },
        },
      }),
    ).toBeDefined();
  });
});
