/** Minimal SVG path "d" parser → polygon rings for Illustrator import. */

export interface SvgPathRing {
  points: Array<[number, number]>;
  closed: boolean;
}

const MAX_SEGMENTS = 8000;
const MAX_RINGS = 200;

export function parseSvgPathD(d: string): SvgPathRing[] {
  const rings: SvgPathRing[] = [];
  let current: Array<[number, number]> = [];
  let cx = 0;
  let cy = 0;
  let sx = 0;
  let sy = 0;
  let segments = 0;

  const tokens = tokenize(d);
  let i = 0;

  function pushPoint(x: number, y: number): void {
    if (segments++ > MAX_SEGMENTS) {
      throw new Error(`SVG path exceeds ${MAX_SEGMENTS} segments`);
    }
    current.push([x, y]);
    cx = x;
    cy = y;
  }

  function closeRing(): void {
    if (current.length >= 2) {
      rings.push({ points: current, closed: true });
      if (rings.length > MAX_RINGS) {
        throw new Error(`SVG path exceeds ${MAX_RINGS} rings`);
      }
    }
    current = [];
  }

  while (i < tokens.length) {
    const cmd = tokens[i++];
    if (!cmd || cmd.length !== 1) continue;
    const c = cmd;
    const rel = c === c.toLowerCase();
    const C = c.toUpperCase();

    if (C === 'M') {
      if (current.length >= 2) closeRing();
      const x = Number(tokens[i++]);
      const y = Number(tokens[i++]);
      const ax = rel ? cx + x : x;
      const ay = rel ? cy + y : y;
      sx = ax;
      sy = ay;
      pushPoint(ax, ay);
      while (i < tokens.length && !isCommand(tokens[i])) {
        const lx = Number(tokens[i++]);
        const ly = Number(tokens[i++]);
        pushPoint(rel ? cx + lx : lx, rel ? cy + ly : ly);
      }
    } else if (C === 'L') {
      while (i < tokens.length && !isCommand(tokens[i])) {
        const x = Number(tokens[i++]);
        const y = Number(tokens[i++]);
        pushPoint(rel ? cx + x : x, rel ? cy + y : y);
      }
    } else if (C === 'H') {
      while (i < tokens.length && !isCommand(tokens[i])) {
        const x = Number(tokens[i++]);
        pushPoint(rel ? cx + x : x, cy);
      }
    } else if (C === 'V') {
      while (i < tokens.length && !isCommand(tokens[i])) {
        const y = Number(tokens[i++]);
        pushPoint(cx, rel ? cy + y : y);
      }
    } else if (C === 'Z') {
      if (current.length >= 2) {
        pushPoint(sx, sy);
        closeRing();
      }
    } else if (C === 'C') {
      while (i < tokens.length && !isCommand(tokens[i])) {
        const x1 = Number(tokens[i++]);
        const y1 = Number(tokens[i++]);
        const x2 = Number(tokens[i++]);
        const y2 = Number(tokens[i++]);
        const x = Number(tokens[i++]);
        const y = Number(tokens[i++]);
        const ax1 = rel ? cx + x1 : x1;
        const ay1 = rel ? cy + y1 : y1;
        const ax2 = rel ? cx + x2 : x2;
        const ay2 = rel ? cy + y2 : y2;
        const ax = rel ? cx + x : x;
        const ay = rel ? cy + y : y;
        flattenCubic(cx, cy, ax1, ay1, ax2, ay2, ax, ay, pushPoint);
        cx = ax;
        cy = ay;
      }
    } else {
      throw new Error(`Unsupported SVG path command: ${c}`);
    }
  }

  if (current.length >= 2) closeRing();
  return rings;
}

function flattenCubic(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number,
  emit: (x: number, y: number) => void,
  steps = 12,
): void {
  for (let s = 1; s <= steps; s++) {
    const t = s / steps;
    const u = 1 - t;
    const x = u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3;
    const y = u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3;
    emit(x, y);
  }
}

function isCommand(t: string): boolean {
  return /^[a-zA-Z]$/.test(t);
}

function tokenize(d: string): string[] {
  return d
    .replace(/,/g, ' ')
    .replace(/([a-zA-Z])/g, ' $1 ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}
