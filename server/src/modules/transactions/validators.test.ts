import { describe, expect, it } from 'vitest'
import { validateTransactionInput } from './validators.js'

describe('validateTransactionInput', () => {
  it('accepts an expense with a spend category', () => {
    expect(
      validateTransactionInput(
        {
          kind: 'EXPENSE',
          name: '  Lunch  ',
          amountCents: 1_250,
          category: 'FOOD',
          occurredOn: 21,
        },
        2026,
        12,
      ),
    ).toEqual({
      kind: 'EXPENSE',
      name: 'Lunch',
      amountCents: 1_250,
      category: 'FOOD',
      occurredOn: 21,
      notes: null,
    })
  })

  it('defaults transfer category to Other', () => {
    expect(
      validateTransactionInput(
        {
          kind: 'TRANSFER',
          name: 'To savings',
          amountCents: 5_000,
          occurredOn: 3,
        },
        2026,
        3,
      ).category,
    ).toBe('OTHER')
  })

  it('rejects bill categories on expenses and days outside the month', () => {
    expect(() =>
      validateTransactionInput(
        {
          kind: 'EXPENSE',
          name: 'Rent',
          amountCents: 90_000,
          category: 'RENT',
          occurredOn: 1,
        },
        2026,
        12,
      ),
    ).toThrow(/cannot be used as an expense/)

    expect(() =>
      validateTransactionInput(
        {
          kind: 'EXPENSE',
          name: 'Coffee',
          amountCents: 350,
          category: 'DRINKS',
          occurredOn: 31,
        },
        2026,
        2,
      ),
    ).toThrow(/1 to 28/)
  })
})
