export type CountUpTiming = { delayMs: number; durationMs: number }

/** Value on the way from 0 to the target. Fast at first, then settles. */
export function countUpValue(
  target: number,
  elapsedMs: number,
  { delayMs, durationMs }: CountUpTiming,
) {
  const progress = Math.min(1, Math.max(0, (elapsedMs - delayMs) / durationMs))
  return Math.round(target * (1 - (1 - progress) ** 4))
}
