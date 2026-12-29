import { describe, expect, it } from 'vitest'
import { validateItemInput } from './validators.js'

describe('validateItemInput', () => {
  it('accepts a normal expense bill', () => {
    expect(
      validateItemInput({
        name: '  Rent  ',
        amountCents: 90_000,
        direction: 'EXPENSE',
        category: 'RENT',
        billingDay: 1,
      }),
    ).toEqual({
      name: 'Rent',
      amountCents: 90_000,
      direction: 'EXPENSE',
      category: 'RENT',
      billingDay: 1,
      notes: null,
      active: true,
      paid: false,
    })
  })

  it('rejects empty names and non-positive amounts', () => {
    expect(() =>
      validateItemInput({
        name: '   ',
        amountCents: 100,
        direction: 'EXPENSE',
        category: 'BILL',
      }),
    ).toThrow(/Name is required/)

    expect(() =>
      validateItemInput({
        name: 'Coffee',
        amountCents: 0,
        direction: 'EXPENSE',
        category: 'OTHER',
      }),
    ).toThrow(/positive integer/)
  })

  it('rejects invalid billing days', () => {
    expect(() =>
      validateItemInput({
        name: 'Bill',
        amountCents: 100,
        direction: 'EXPENSE',
        category: 'BILL',
        billingDay: 0,
      }),
    ).toThrow(/1 to 31/)

    expect(() =>
      validateItemInput({
        name: 'Bill',
        amountCents: 100,
        direction: 'EXPENSE',
        category: 'BILL',
        billingDay: 32,
      }),
    ).toThrow(/1 to 31/)
  })

  it('enforces category vs direction rules', () => {
    expect(() =>
      validateItemInput({
        name: 'Salary',
        amountCents: 100,
        direction: 'EXPENSE',
        category: 'GOVERNMENT',
      }),
    ).toThrow(/only be used as income/)

    expect(() =>
      validateItemInput({
        name: 'Rent',
        amountCents: 100,
        direction: 'INCOME',
        category: 'RENT',
      }),
    ).toThrow(/only be used as an expense/)

    expect(() =>
      validateItemInput({
        name: 'Salary',
        amountCents: 100,
        direction: 'EXPENSE',
        category: 'SALARY',
      }),
    ).toThrow(/only be used as income/)

    expect(() =>
      validateItemInput({
        name: 'Lunch',
        amountCents: 100,
        direction: 'EXPENSE',
        category: 'FOOD',
      }),
    ).toThrow(/only be used on transactions/)
  })
})
