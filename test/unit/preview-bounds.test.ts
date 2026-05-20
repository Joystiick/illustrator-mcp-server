import { describe, expect, it } from 'vitest';
import { clipBounds, scaleBounds } from '../../src/vlm/preview.js';

describe('preview bounds helpers', () => {
  it('scaleBounds multiplies by export scale once', () => {
    const scaled = scaleBounds({ left: 10, top: 20, width: 30, height: 40 }, 2);
    expect(scaled).toEqual({ left: 20, top: 40, width: 60, height: 80 });
  });

  it('clipBounds returns intersection in clip-local space', () => {
    const clipped = clipBounds(
      { left: 50, top: 50, width: 100, height: 100 },
      { x: 80, y: 80, width: 60, height: 60 },
    );
    expect(clipped).toEqual({ left: 0, top: 0, width: 60, height: 60 });
  });

  it('clipBounds returns null when disjoint', () => {
    expect(
      clipBounds({ left: 0, top: 0, width: 10, height: 10 }, { x: 20, y: 20, width: 5, height: 5 }),
    ).toBeNull();
  });
});
