import { describe, expect, it } from 'vitest'
import { validateMonthBalances, validateYearMonth } from './validators.js'

describe('validateYearMonth', () => {
  it('accepts a calendar month in range', () => {
    expect(() => validateYearMonth(2026, 12)).not.toThrow()
  })

  it('rejects a year or month outside range', () => {
    expect(() => validateYearMonth(1999, 12)).toThrow(/Year must be/)
    expect(() => validateYearMonth(2026, 13)).toThrow(/Month must be/)
  })
})

describe('validateMonthBalances', () => {
  it('accepts zero cash and savings', () => {
    expect(validateMonthBalances(0, 0)).toEqual({
      bankBalanceCents: 0,
      savingsCents: 0,
    })
  })

  it('rejects a negative balance', () => {
    expect(() => validateMonthBalances(-1, 0)).toThrow(/integer/)
    expect(() => validateMonthBalances(0, -1)).toThrow(/integer/)
  })
})
