import { describe, expect, it } from 'vitest';
import { captureInputSchema } from './helpers/tool-schema.js';
import { register as registerAnalyzeAssets } from '../../src/tools/agent/analyze-assets.js';

describe('analyze_assets tool', () => {
  it('accepts scope with default document', () => {
    const schema = captureInputSchema(registerAnalyzeAssets);
    expect(schema.parse({})).toEqual({ scope: 'document' });
    expect(schema.parse({ scope: 'selection' })).toEqual({ scope: 'selection' });
    expect(schema.parse({ scope: 'Images' })).toEqual({ scope: 'Images' });
  });
});
