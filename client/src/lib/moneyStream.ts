export type StreamFact = 'in' | 'out' | 'left'

/**
 * Shape of the money stream in a unit box. `along` runs from start to end with
 * the flow, and `across` runs from leftover (0, top) to money out (1, bottom).
 *
 * The stream is a stack of lanes from 0 to 1. Lanes below `leftShare` end as
 * leftover and the rest as money out. Lanes from `incomeShare` up have no
 * income behind them, so they only appear at the split (overspent).
 */
export type StreamShape = {
  empty: boolean
  leftShare: number
  incomeShare: number
  startOffset: number
}

/** Where the stream runs in its box. Offsets are the position of lane 0. */
export type StreamPath = {
  /** Thickness of all lanes together, at the start and at the end. */
  thickness: readonly [number, number]
  startCentre: number
  leftOffset: number
  outOffset: number
  leftBend: readonly [number, number]
  outBend: readonly [number, number]
  /** Money out rises with leftover before it turns away. */
  outFollows: boolean
  /** How far the ends run past the box, so they are not seen fading. */
  bleed: number
}

/** An opening in the strands where text can sit. Sizes are in pixels. */
export type StreamGap = {
  /** Middle of the opening along the stream, from 0 to 1. */
  at: number
  halfWidth: number
  halfHeight: number
}

export type StreamGaps = Record<StreamFact, StreamGap>

export const HOME_PATH: StreamPath = {
  thickness: [0.62, 0.62],
  startCentre: 0.5,
  leftOffset: 0.04,
  outOffset: 0.34,
  leftBend: [0.3, 0.8],
  outBend: [0.3, 0.8],
  outFollows: false,
  bleed: 0,
}

const MIN_VISIBLE_SHARE = 0.02

/** Keep a part that exists wide enough to see. */
function visible(share: number) {
  if (share <= 0) return 0
  if (share >= 1) return 1
  return Math.min(1 - MIN_VISIBLE_SHARE, Math.max(MIN_VISIBLE_SHARE, share))
}

export function moneyStreamShape(
  incomeCents: number,
  expenseCents: number,
  path: StreamPath = HOME_PATH,
): StreamShape {
  const spentCents = Math.max(0, expenseCents)
  const totalCents = Math.max(incomeCents, spentCents)
  const empty = totalCents === 0
  const incomeShare = empty
    ? 1
    : visible(Math.max(0, incomeCents) / totalCents)
  return {
    empty,
    leftShare: empty ? 0.5 : visible(1 - spentCents / totalCents),
    incomeShare,
    // Centre money in, but keep the missing part inside the box.
    startOffset: Math.min(
      path.startCentre - (incomeShare * path.thickness[0]) / 2,
      path.outOffset,
    ),
  }
}

export type StreamPart = 'leftover' | 'out' | 'missing'

function smoothstep([from, to]: readonly [number, number], value: number) {
  const x = Math.min(1, Math.max(0, (value - from) / (to - from)))
  return x * x * (3 - 2 * x)
}

/** Position of one lane across the box. The shader uses the same formula. */
function laneAcross(
  path: StreamPath,
  shape: StreamShape,
  lane: number,
  out: boolean,
  along: number,
) {
  const start = shape.startOffset + lane * path.thickness[0]
  const left = path.leftOffset + lane * path.thickness[1]
  const towardsLeft = start + (left - start) * smoothstep(path.leftBend, along)
  if (!out) return towardsLeft
  const base = path.outFollows ? towardsLeft : start
  const end = path.outOffset + lane * path.thickness[1]
  return base + (end - base) * smoothstep(path.outBend, along)
}

/** Middle of a gap in percent of the box, so text can be placed in it. */
export function streamGapPoint(
  shape: StreamShape,
  path: StreamPath,
  fact: StreamFact,
  at: number,
) {
  const lane = {
    in: shape.incomeShare / 2,
    left: shape.leftShare / 2,
    out: (shape.leftShare + shape.incomeShare) / 2,
  }[fact]
  return {
    x: (at * (1 + 2 * path.bleed) - path.bleed) * 100,
    y: laneAcross(path, shape, lane, fact === 'out', at) * 100,
  }
}

const OUTLINE_STEPS = 32

/** Filled outline of one part, in a 100 by 100 box. Null when it has no width. */
export function streamPartPath(
  shape: StreamShape,
  part: StreamPart,
  path: StreamPath = HOME_PATH,
): string | null {
  const [from, to] =
    part === 'leftover'
      ? [0, shape.leftShare]
      : part === 'out'
        ? [shape.leftShare, shape.incomeShare]
        : [Math.max(shape.leftShare, shape.incomeShare), 1]
  if (to - from <= 0) return null

  const begin = part === 'missing' ? path.outBend[0] : 0
  const edge = (lane: number) =>
    Array.from({ length: OUTLINE_STEPS + 1 }, (_, step) => {
      const along = begin + ((1 - begin) * step) / OUTLINE_STEPS
      const across = laneAcross(path, shape, lane, part !== 'leftover', along)
      return `${(along * 100).toFixed(2)} ${(across * 100).toFixed(2)}`
    })

  return `M${[...edge(from), ...edge(to).reverse()].join(' L')} Z`
}
