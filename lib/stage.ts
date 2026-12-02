export const STAGE_DWELL_MS = 5500;

export function nextStageIndex(current: number, length: number) {
  if (length <= 0) return 0;
  return (current + 1) % length;
}
