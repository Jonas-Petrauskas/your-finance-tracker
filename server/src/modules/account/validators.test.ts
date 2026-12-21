import { describe, expect, it } from 'vitest'
import { validateImportRow, validateImportRows } from './validators.js'

describe('validateImportRow', () => {
  it('reads a dated expense into a month day', () => {
    expect(
      validateImportRow({
        date: '2026-12-21',
        name: '  Coffee  ',
        amountCents: 300,
        kind: 'EXPENSE',
        category: 'FOOD',
        labelName: 'Coffee',
      }),
    ).toEqual({
      year: 2026,
      month: 12,
      data: {
        kind: 'EXPENSE',
        name: 'Coffee',
        amountCents: 300,
        category: 'FOOD',
        occurredOn: 21,
        notes: null,
        labelName: 'Coffee',
      },
    })
  })

  it('rejects a date outside YYYY-MM-DD', () => {
    expect(() =>
      validateImportRow({
        date: '21/12/2026',
        name: 'Coffee',
        amountCents: 300,
        kind: 'EXPENSE',
        category: 'FOOD',
      }),
    ).toThrow('Date must be YYYY-MM-DD')
  })

  it('rejects an empty import', () => {
    expect(() => validateImportRows([])).toThrow(
      'Choose at least one row to import',
    )
  })
})
