import { describe, expect, it } from 'vitest'
import { validateBudgetAmount, validateBudgetCategory } from './validators.js'

describe('validateBudgetAmount', () => {
  it('accepts a positive integer cap', () => {
    expect(validateBudgetAmount(40_000)).toBe(40_000)
  })

  it('rejects zero, negative, and fractional caps', () => {
    expect(() => validateBudgetAmount(0)).toThrow(/positive integer/)
    expect(() => validateBudgetAmount(-1)).toThrow(/positive integer/)
    expect(() => validateBudgetAmount(10.5)).toThrow(/positive integer/)
  })
})

describe('validateBudgetCategory', () => {
  it('accepts spend categories', () => {
    expect(validateBudgetCategory('FOOD')).toBe('FOOD')
    expect(validateBudgetCategory('HOME')).toBe('HOME')
  })

  it('rejects income categories', () => {
    expect(() => validateBudgetCategory('SALARY')).toThrow(/spend cap/)
    expect(() => validateBudgetCategory('EXTRA_INCOME')).toThrow(/spend cap/)
  })
})
