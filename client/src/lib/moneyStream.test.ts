import { describe, expect, it } from 'vitest'
import { moneyStreamShape, STREAM_THICKNESS, streamPartPath } from './moneyStream'

describe('moneyStreamShape', () => {
  it('splits the stream by what is left', () => {
    const shape = moneyStreamShape(110_000, 95_000)
    expect(shape.leftShare).toBeCloseTo(150 / 1100)
    expect(shape.incomeShare).toBe(1)
  })

  it('keeps a small leftover visible, and drops it when nothing is left', () => {
    expect(moneyStreamShape(110_000, 109_999).leftShare).toBe(0.02)
    expect(moneyStreamShape(110_000, 110_000).leftShare).toBe(0)
  })

  it('makes money in thinner than money out when overspent', () => {
    const shape = moneyStreamShape(100_000, 125_000)
    expect(shape.leftShare).toBe(0)
    expect(shape.incomeShare).toBeCloseTo(0.8)
  })

  it('stays inside the box when there is only spending', () => {
    const shape = moneyStreamShape(0, 5_000)
    expect(shape.startOffset + STREAM_THICKNESS).toBeLessThan(1)
  })

  it('marks a month with nothing logged', () => {
    expect(moneyStreamShape(0, 0).empty).toBe(true)
  })
})

describe('streamPartPath', () => {
  it('draws only the parts that exist', () => {
    const fine = moneyStreamShape(110_000, 95_000)
    expect(streamPartPath(fine, 'leftover')).toMatch(/^M0\.00 19\.00/)
    expect(streamPartPath(fine, 'out')).not.toBeNull()
    expect(streamPartPath(fine, 'missing')).toBeNull()

    const over = moneyStreamShape(100_000, 125_000)
    expect(streamPartPath(over, 'leftover')).toBeNull()
    expect(streamPartPath(over, 'missing')).toMatch(/^M30\.00/)
  })

  it('has no income part when there is only spending', () => {
    const shape = moneyStreamShape(0, 5_000)
    expect(streamPartPath(shape, 'out')).toBeNull()
    expect(streamPartPath(shape, 'missing')).not.toBeNull()
  })
})
