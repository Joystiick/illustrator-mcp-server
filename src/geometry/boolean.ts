import polygonClipping from 'polygon-clipping';
import type { Geom, MultiPolygon, Pair } from 'polygon-clipping';

const { difference, intersection, union, xor } = polygonClipping;
import type { SvgPathRing } from './svg-path.js';

export type BooleanOp = 'unite' | 'subtract' | 'intersect' | 'xor';

const BOOLEAN_FN: Record<
  BooleanOp,
  (subject: Geom, clip: Geom) => MultiPolygon
> = {
  unite: (subject, clip) => union(subject, clip),
  subtract: (subject, clip) => difference(subject, clip),
  intersect: (subject, clip) => intersection(subject, clip),
  xor: (subject, clip) => xor(subject, clip),
};

/** Convert rings to polygon-clipping MultiPolygon (one polygon per ring). */
function ringsToMultiPolygon(rings: SvgPathRing[]): MultiPolygon {
  return rings.map((r) => [r.points as Pair[]]);
}

export interface BooleanRegion {
  outer: Array<[number, number]>;
  holes: Array<Array<[number, number]>>;
}

export function booleanPaths(
  subject: SvgPathRing[],
  clip: SvgPathRing[],
  op: BooleanOp,
): SvgPathRing[] {
  const result = BOOLEAN_FN[op](
    ringsToMultiPolygon(subject),
    ringsToMultiPolygon(clip),
  );
  const out: SvgPathRing[] = [];
  for (const poly of result) {
    for (const ring of poly) {
      if (ring.length >= 3) {
        out.push({
          points: ring.map((p) => [p[0], p[1]] as [number, number]),
          closed: true,
        });
      }
    }
  }
  return out;
}

/** Boolean result preserving outer/hole structure for Illustrator compound paths. */
export function booleanToRegions(
  subject: SvgPathRing[],
  clip: SvgPathRing[],
  op: BooleanOp,
): BooleanRegion[] {
  const result = BOOLEAN_FN[op](
    ringsToMultiPolygon(subject),
    ringsToMultiPolygon(clip),
  );
  const regions: BooleanRegion[] = [];
  for (const poly of result) {
    if (!poly.length || poly[0].length < 3) continue;
    regions.push({
      outer: poly[0].map((p) => [p[0], p[1]] as [number, number]),
      holes: poly.slice(1).map((ring) => ring.map((p) => [p[0], p[1]] as [number, number])),
    });
  }
  return regions;
}
