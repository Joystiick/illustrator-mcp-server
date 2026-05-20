declare module 'polygon-clipping' {
  type Polygon = number[][][];
  type MultiPolygon = number[][][][];

  export function union(a: MultiPolygon, b: MultiPolygon): MultiPolygon;
  export function intersection(a: MultiPolygon, b: MultiPolygon): MultiPolygon;
  export function difference(a: MultiPolygon, b: MultiPolygon): MultiPolygon;
  export function xor(a: MultiPolygon, b: MultiPolygon): MultiPolygon;
}
