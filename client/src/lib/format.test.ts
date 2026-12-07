import { describe, expect, it } from 'vitest'
import { amountToCents, balanceToCents, centsToInput } from './format'

describe('amountToCents', () => {
  it('parses decimal and comma amounts', () => {
    expect(amountToCents('12.34')).toBe(1234)
    expect(amountToCents('12,34')).toBe(1234)
    expect(amountToCents(' 9 ')).toBe(900)
  })

  it('rejects empty, zero, and invalid values', () => {
    expect(amountToCents('')).toBeNull()
    expect(amountToCents('0')).toBeNull()
    expect(amountToCents('-1')).toBeNull()
    expect(amountToCents('abc')).toBeNull()
  })
})

describe('balanceToCents', () => {
  it('allows zero balances', () => {
    expect(balanceToCents('0')).toBe(0)
    expect(balanceToCents('10.50')).toBe(1050)
  })

  it('rejects negatives', () => {
    expect(balanceToCents('-0.01')).toBeNull()
  })
})

describe('centsToInput', () => {
  it('formats cents as a fixed decimal string', () => {
    expect(centsToInput(0)).toBe('0.00')
    expect(centsToInput(199)).toBe('1.99')
  })
})
