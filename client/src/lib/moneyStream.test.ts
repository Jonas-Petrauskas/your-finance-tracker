import { describe, expect, it } from 'vitest'
import {
  HOME_PATH,
  moneyStreamShape,
  streamGapPoint,
  streamPartPath,
  type StreamFact,
} from './moneyStream'
import { LANDING_PHONE_LOOK, LANDING_WIDE_LOOK } from './streamLooks'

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
    expect(shape.startOffset + HOME_PATH.thickness[0]).toBeLessThan(1)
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

  it.each([
    ['wide', LANDING_WIDE_LOOK.path],
    ['phone', LANDING_PHONE_LOOK.path],
  ])('keeps the %s landing stream inside the page', (_, path) => {
    const shape = moneyStreamShape(290_000, 72_000, path)
    for (const part of ['leftover', 'out'] as const) {
      const numbers = streamPartPath(shape, part, path)?.match(/-?\d+\.\d+/g)
      expect(numbers?.every((n) => Number(n) >= 0 && Number(n) <= 100)).toBe(true)
    }
  })
})

describe('streamGapPoint', () => {
  it.each([
    ['wide', LANDING_WIDE_LOOK],
    ['phone', LANDING_PHONE_LOOK],
  ])('puts each %s landing amount in its own part', (_, { path, gaps }) => {
    const shape = moneyStreamShape(290_000, 72_000, path)
    const point = (fact: StreamFact) =>
      streamGapPoint(shape, path, fact, gaps[fact].at)
    expect(point('in').x).toBeLessThan(25)
    expect(point('in').y).toBeCloseTo(path.startCentre * 100, -1)
    expect(point('left').y).toBeLessThan(point('in').y)
    expect(point('out').y).toBeGreaterThan(point('in').y)
    expect(point('out').y).toBeLessThan(95)
  })
})
