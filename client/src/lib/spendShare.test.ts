import { describe, expect, it } from 'vitest'
import { spendShare } from './spendShare'

describe('spendShare', () => {
  it('splits spend and leftover against income', () => {
    const share = spendShare(300_000, 51_800)
    expect(share.totalCents).toBe(300_000)
    expect(share.spentShare).toBeCloseTo(51_800 / 300_000)
    expect(share.leftoverShare).toBeCloseTo(248_200 / 300_000)
    expect(share.leftoverCents).toBe(248_200)
  })

  it('fills the ring when spend meets or passes income', () => {
    const share = spendShare(100_000, 140_000)
    expect(share.totalCents).toBe(140_000)
    expect(share.spentShare).toBe(1)
    expect(share.leftoverShare).toBe(0)
    expect(share.leftoverCents).toBe(-40_000)
  })

  it('stays empty when the month has no income or spend', () => {
    expect(spendShare(0, 0)).toEqual({
      spentCents: 0,
      totalCents: 0,
      leftoverCents: 0,
      spentShare: 0,
      leftoverShare: 0,
    })
  })
})
