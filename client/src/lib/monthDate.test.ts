import { describe, expect, it } from 'vitest'
import {
  dayFromMonthDate,
  defaultOccurredOn,
  monthDateBounds,
  monthDateValue,
} from './monthDate'

describe('monthDateValue', () => {
  it('pads month and day', () => {
    expect(monthDateValue(2026, 3, 9)).toBe('2026-03-09')
  })
})

describe('monthDateBounds', () => {
  it('limits the control to the open month', () => {
    expect(monthDateBounds(2026, 2)).toEqual({
      min: '2026-02-01',
      max: '2026-02-28',
    })
  })
})

describe('defaultOccurredOn', () => {
  it('uses today in the current month', () => {
    expect(defaultOccurredOn(2026, 12, new Date(2026, 11, 21))).toBe(21)
  })

  it('uses the first day in another month', () => {
    expect(defaultOccurredOn(2026, 11, new Date(2026, 11, 21))).toBe(1)
  })
})

describe('dayFromMonthDate', () => {
  it('reads a day inside the open month', () => {
    expect(dayFromMonthDate('2026-12-21', 2026, 12)).toBe(21)
  })

  it('rejects a date outside the open month', () => {
    expect(dayFromMonthDate('2026-11-30', 2026, 12)).toBeNull()
    expect(dayFromMonthDate('2026-12-32', 2026, 12)).toBeNull()
  })
})
