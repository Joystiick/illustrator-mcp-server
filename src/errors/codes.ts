/** Structured error codes (jinkeda-compatible taxonomy). */
export const ErrorCodes = {
  // Validation
  V001: 'V001',
  V002: 'V002',
  V003: 'V003',
  // COM / host
  C001: 'C001',
  C002: 'C002',
  // Runtime / JSX
  R001: 'R001',
  R002: 'R002',
  // Script
  S001: 'S001',
  // Geometry / path
  G001: 'G001',
  G002: 'G002',
  // SVG
  SVG001: 'SVG001',
  // Query
  Q001: 'Q001',
  Q002: 'Q002',
  Q003: 'Q003',
  Q004: 'Q004',
} as const;

export type ErrorCode = (typeof ErrorCodes)[keyof typeof ErrorCodes];

const SUGGESTIONS: Partial<Record<ErrorCode, string[]>> = {
  C001: ['Launch Adobe Illustrator before calling tools.', 'Ensure scripting is enabled in Preferences.'],
  C002: ['Close modal dialogs in Illustrator and retry.', 'Check PowerShell execution policy on Windows.'],
  V001: ['Check required parameters against the tool schema.'],
  V002: ['Open a document or call create_document first.'],
  Q001: ['Reduce selection complexity or hide locked layers blocking the view.'],
  Q003: ['Move background layers (Sky, Background, BG) to the bottom of the layer stack.'],
  Q004: ['Confirm intentional full-canvas blend overlays; switch to Normal blend if accidental.'],
  G001: ['Simplify path geometry or reduce point count before boolean ops.'],
  SVG001: ['Use a simpler SVG path or reduce segment count.'],
};

export function suggestionsFor(code: ErrorCode): string[] {
  return SUGGESTIONS[code] ?? ['Review parameters and Illustrator document state, then retry.'];
}
