export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

export const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount

/** 0 before `start`, 1 after `end`, eased in between. */
export const smoothstep = (start: number, end: number, value: number) => {
  const x = clamp((value - start) / (end - start))
  return x * x * (3 - 2 * x)
}
