import { describe, expect, it } from 'vitest';
import { buildProbeOverlaySvg } from '../../src/vlm/probe-overlay.js';

describe('buildProbeOverlaySvg', () => {
  it('renders crosshair and label for a point', () => {
    const svg = buildProbeOverlaySvg(
      [{ x: 100, y: 50, label: 'center' }],
      200,
      100,
      200,
      100,
    );
    expect(svg).toContain('<line');
    expect(svg).toContain('<circle');
    expect(svg).toContain('center');
    expect(svg).toContain('(100, 50)');
  });

  it('returns empty overlay svg when no points', () => {
    const svg = buildProbeOverlaySvg([], 100, 100, 100, 100);
    expect(svg).not.toContain('<line');
  });
});
