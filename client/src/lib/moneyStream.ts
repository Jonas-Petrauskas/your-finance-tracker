import { spendShare } from './spendShare'

export type StreamFact = 'in' | 'out'

/**
 * Shape of the Home money stream in a unit box. `along` runs left to right with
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

export const STREAM_THICKNESS = 0.62
export const STREAM_MARGIN = 0.04
export const STREAM_BEND = [0.3, 0.8] as const
export const LEFT_OFFSET = STREAM_MARGIN
export const OUT_OFFSET = 1 - STREAM_MARGIN - STREAM_THICKNESS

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
): StreamShape {
  const share = spendShare(incomeCents, expenseCents)
  const empty = share.totalCents === 0
  const incomeShare = empty
    ? 1
    : visible(Math.max(0, incomeCents) / share.totalCents)
  return {
    empty,
    leftShare: empty ? 0.5 : visible(share.leftoverShare),
    incomeShare,
    // Centre money in, but keep the missing part inside the box.
    startOffset: Math.min(0.5 - (incomeShare * STREAM_THICKNESS) / 2, OUT_OFFSET),
  }
}

export type StreamPart = 'leftover' | 'out' | 'missing'

/** Filled outline of one part, in a 100 by 100 box. Null when it has no width. */
export function streamPartPath(
  shape: StreamShape,
  part: StreamPart,
): string | null {
  const [from, to] =
    part === 'leftover'
      ? [0, shape.leftShare]
      : part === 'out'
        ? [shape.leftShare, shape.incomeShare]
        : [Math.max(shape.leftShare, shape.incomeShare), 1]
  if (to - from <= 0) return null

  const [bendStart, bendEnd] = STREAM_BEND
  const endOffset = part === 'leftover' ? LEFT_OFFSET : OUT_OFFSET
  const third = (bendEnd - bendStart) / 3
  const begin = part === 'missing' ? bendStart : 0
  const at = (along: number, across: number) =>
    `${(along * 100).toFixed(2)} ${(across * 100).toFixed(2)}`
  const start = (lane: number) => shape.startOffset + lane * STREAM_THICKNESS
  const end = (lane: number) => endOffset + lane * STREAM_THICKNESS

  // Controls at thirds make this curve the same smoothstep the shader uses.
  return [
    `M${at(begin, start(from))}`,
    `L${at(bendStart, start(from))}`,
    `C${at(bendStart + third, start(from))} ${at(bendEnd - third, end(from))} ${at(bendEnd, end(from))}`,
    `L${at(1, end(from))}`,
    `L${at(1, end(to))}`,
    `L${at(bendEnd, end(to))}`,
    `C${at(bendEnd - third, end(to))} ${at(bendStart + third, start(to))} ${at(bendStart, start(to))}`,
    `L${at(begin, start(to))}`,
    'Z',
  ].join(' ')
}
