import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const AUTO_TAG_PATH = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'jsx',
  'libraries',
  'auto_tag.jsx',
);

let cachedRunnerBody: string | null = null;

/** auto_tag.jsx body without the outer IIFE wrapper (for post-script invoke with __PARAMS__). */
export function getAutoTagRunnerBody(): string {
  if (!cachedRunnerBody) {
    const raw = readFileSync(AUTO_TAG_PATH, 'utf8');
    cachedRunnerBody = raw
      .replace(/^\s*\(function\s*\(\)\s*\{\r?\n/, '')
      .replace(/\r?\n\}\)\(\);\s*$/, '');
  }
  return cachedRunnerBody;
}

export type AutoTagInvokeOptions = {
  scope?: 'activeLayer' | 'document';
  cap?: number;
  cushion?: number;
};

/** ExtendScript snippet: sets __PARAMS__, runs auto_tag logic, returns parsed object. */
export function buildAutoTagInvoke(
  mode: string,
  preCountExpr = 'preCount',
  options?: AutoTagInvokeOptions,
): string {
  const scope = options?.scope ?? 'activeLayer';
  const cap = options?.cap ?? 200;
  const cushion = options?.cushion ?? 2;
  return `
    __PARAMS__ = { mode: ${JSON.stringify(mode)}, preCount: ${preCountExpr}, scope: ${JSON.stringify(scope)}, cap: ${cap}, cushion: ${cushion} };
    JSON.parse((function () {
${getAutoTagRunnerBody()}
    })());
`;
}
