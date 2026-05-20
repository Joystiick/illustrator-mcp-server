/** VLM preview cadence — auto-preview every N execute_script calls. */
let scriptCallCount = 0;

const DEFAULT_CADENCE = 5;

export function bumpScriptCadence(): number {
  scriptCallCount += 1;
  return scriptCallCount;
}

export function shouldAutoPreview(
  options: { preview?: boolean; final_step?: boolean },
  cadence = DEFAULT_CADENCE,
): boolean {
  if (options.final_step) return true;
  if (options.preview === true) return true;
  if (options.preview === false) return false;
  return scriptCallCount % cadence === 0;
}

export function resetCadence(): void {
  scriptCallCount = 0;
}
