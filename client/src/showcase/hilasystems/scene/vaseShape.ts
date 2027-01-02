import { clamp } from './math'

/** Radii run from base to rim. Ribs are the depth of 18 fine ribs, and twist is in turns. */
export const VASE = {
  radii: [0.5, 0.78, 0.92, 0.78, 0.5, 0.44, 0.6],
  ribs: 0.05,
  twist: 0.28,
  height: 2.6,
}

/** Smooth outline radius at a height from 0 (base) to 1 (rim). */
export function outlineRadius(height: number) {
  const { radii } = VASE
  const x = clamp(height) * (radii.length - 1)
  const i = Math.min(radii.length - 2, Math.floor(x))
  const f = x - i
  const at = (k: number) => radii[clamp(k, 0, radii.length - 1)]
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
  return (
    0.5 *
    (2 * b +
      (c - a) * f +
      (2 * a - 5 * b + 4 * c - d) * f * f +
      (3 * b - a - 3 * c + d) * f * f * f)
  )
}

/** Surface radius including the twisted ribs. */
export function surfaceRadius(height: number, angle: number) {
  const turned = angle + VASE.twist * height * Math.PI * 2
  return outlineRadius(height) * (1 + VASE.ribs * Math.cos(18 * turned))
}
