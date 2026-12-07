import { describe, expect, it } from 'vitest'
import { validateBankBalance, validateCurrency } from './money.js'

describe('validateCurrency', () => {
  it('normalizes a valid code', () => {
    expect(validateCurrency(' eur ')).toBe('EUR')
  })

  it('rejects non-3-letter codes', () => {
    expect(() => validateCurrency('EU')).toThrow(/3-letter/)
    expect(() => validateCurrency('EURO')).toThrow(/3-letter/)
    expect(() => validateCurrency('12')).toThrow(/3-letter/)
  })
})

describe('validateBankBalance', () => {
  it('accepts zero and positive integer cents', () => {
    expect(validateBankBalance(0)).toBe(0)
    expect(validateBankBalance(1250)).toBe(1250)
  })

  it('rejects negatives and non-integers', () => {
    expect(() => validateBankBalance(-1)).toThrow(/integer/)
    expect(() => validateBankBalance(1.5)).toThrow(/integer/)
  })
})
