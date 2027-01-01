import { describe, expect, it } from 'vitest'
import { previewImportRows } from './importFile'

const months = [{ year: 2026, month: 12 }]

describe('previewImportRows', () => {
  it('accepts a valid expense row', () => {
    const preview = previewImportRows(
      [
        ['date', 'name', 'amount', 'kind', 'category', 'label'],
        ['2026-12-21', 'Coffee', '3.00', 'EXPENSE', 'FOOD', 'Coffee'],
      ],
      months,
    )
    expect(preview.missingColumns).toEqual([])
    expect(preview.rows[0]?.error).toBeNull()
    expect(preview.rows[0]?.input).toMatchObject({
      name: 'Coffee',
      amountCents: 300,
      kind: 'EXPENSE',
      category: 'FOOD',
      labelName: 'Coffee',
    })
  })

  it('moves category names from older exports to the new list', () => {
    const preview = previewImportRows(
      [
        ['date', 'name', 'amount', 'kind', 'category'],
        ['2026-12-21', 'Flat', '900', 'EXPENSE', 'RENT'],
        ['2026-12-21', 'Pay', '900', 'INCOME', 'Income'],
        ['2026-12-21', 'Power', '40', 'EXPENSE', 'Bills'],
      ],
      months,
    )
    expect(preview.rows.map((row) => row.input?.category)).toEqual([
      'HOME',
      'EXTRA_INCOME',
      'BILL',
    ])
  })

  it('names a missing required column', () => {
    expect(
      previewImportRows([['date', 'name', 'amount']], months).missingColumns,
    ).toEqual(['kind', 'category'])
  })

  it('keeps a failed row with the problem named', () => {
    const preview = previewImportRows(
      [
        ['date', 'name', 'amount', 'kind', 'category'],
        ['21/12/2026', 'Coffee', '3.00', 'EXPENSE', 'FOOD'],
      ],
      months,
    )
    expect(preview.rows[0]?.error).toBe('Date must be YYYY-MM-DD')
    expect(preview.rows[0]?.input).toBeNull()
  })
})
