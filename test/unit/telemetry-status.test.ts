import { describe, expect, it } from 'vitest';
import {
  formatZTelemetry,
  isTelemetryScriptAvailable,
  resolveTelemetryScriptPath,
} from '../../src/tools/agent/telemetry-status.js';

describe('telemetry_status', () => {
  it('resolves z_telemetry.jsx in the repo', () => {
    expect(isTelemetryScriptAvailable()).toBe(true);
    expect(resolveTelemetryScriptPath()).toMatch(/z_telemetry\.jsx$/);
  });

  it('formatZTelemetry renders layers and cover markers', () => {
    const text = formatZTelemetry({
      layers: [{ name: 'Art', index: 0, visible: true, locked: false, itemCount: 2 }],
      topLayerItems: [
        {
          name: 'Blocker',
          typename: 'PathItem',
          layerName: 'Art',
          opacity: 100,
          blendingMode: 'Normal',
          coverRatio: 0.92,
          fillColorHex: '#ff0000',
        },
      ],
      totalItemCount: 2,
    });
    expect(text).toContain('Z-ORDER TELEMETRY');
    expect(text).toContain('Blocker');
    expect(text).toContain('🚨');
  });
});
