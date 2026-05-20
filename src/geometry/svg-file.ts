import { readFile } from 'node:fs/promises';

/** Extract the first SVG path `d` attribute from file content. */
export function extractPathDFromSvg(content: string): string {
  const match = content.match(/\bd\s*=\s*["']([^"']+)["']/i);
  if (!match?.[1]) {
    throw new Error('No path d attribute found in SVG');
  }
  return match[1];
}

export async function resolvePathD(params: {
  path_d?: string;
  svg_file?: string;
}): Promise<string> {
  if (params.path_d) return params.path_d;
  if (params.svg_file) {
    const content = await readFile(params.svg_file, 'utf8');
    return extractPathDFromSvg(content);
  }
  throw new Error('Either path_d or svg_file is required');
}
