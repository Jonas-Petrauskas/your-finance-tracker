import { describe, expect, it } from 'vitest'
import {
  dayChoices,
  draftDateLabel,
  draftToEntry,
  filterCategories,
  isDraftChanged,
  labelChoices,
  monthCells,
  neighborMonth,
  newTransactionDraft,
  withKind,
} from './transactionDraft'
import { categoriesForDirection } from './types'

const today = new Date(2027, 0, 14)
const blank = newTransactionDraft(2027, 1, today)
const months = [
  { year: 2027, month: 1 },
  { year: 2026, month: 12 },
  { year: 2026, month: 10 },
]

describe('newTransactionDraft', () => {
  it('starts as an expense today that does not repeat', () => {
    expect(blank).toMatchObject({
      kind: 'EXPENSE',
      category: 'FOOD',
      date: { year: 2027, month: 1, day: 14 },
      repeat: 'NEVER',
    })
  })

  it('starts on the first day of another month', () => {
    expect(newTransactionDraft(2026, 12, today).date.day).toBe(1)
  })
})

describe('withKind', () => {
  it('moves to a category that fits the new type', () => {
    expect(withKind(blank, 'INCOME').category).toBe('SALARY')
  })

  it('keeps the category when the type stays the same', () => {
    const draft = { ...blank, category: 'HEALTH' as const }
    expect(withKind(draft, 'EXPENSE').category).toBe('HEALTH')
  })
})

describe('isDraftChanged', () => {
  it('ignores spaces but notices real changes', () => {
    expect(isDraftChanged({ ...blank, date: { ...blank.date } }, blank)).toBe(
      false,
    )
    expect(isDraftChanged({ ...blank, description: '  ' }, blank)).toBe(false)
    expect(isDraftChanged({ ...blank, amount: '4' }, blank)).toBe(true)
    expect(isDraftChanged({ ...blank, repeat: 'MONTHLY' }, blank)).toBe(true)
    expect(
      isDraftChanged({ ...blank, date: { ...blank.date, day: 13 } }, blank),
    ).toBe(true)
  })
})

describe('draftToEntry', () => {
  it('is null until there is a positive amount', () => {
    expect(draftToEntry({ ...blank, description: 'Tea' })).toBeNull()
    expect(draftToEntry({ ...blank, amount: '0' })).toBeNull()
  })

  it('makes a transaction, trimmed, from a comma amount', () => {
    expect(
      draftToEntry({
        ...blank,
        amount: '4,50',
        description: ' Tea ',
        labelName: ' ',
      }),
    ).toEqual({
      repeat: 'NEVER',
      input: {
        kind: 'EXPENSE',
        name: 'Tea',
        amountCents: 450,
        category: 'FOOD',
        occurredOn: 14,
        notes: null,
        labelName: null,
      },
    })
  })

  it('uses the category name when there is no description', () => {
    expect(draftToEntry({ ...blank, amount: '5' })?.input.name).toBe(
      'Food & Drink',
    )
  })

  it('makes a scheduled bill when it repeats every month', () => {
    const draft = { ...withKind(blank, 'INCOME'), amount: '900' }
    expect(draftToEntry({ ...draft, repeat: 'MONTHLY' })).toEqual({
      repeat: 'MONTHLY',
      input: {
        direction: 'INCOME',
        name: 'Salary',
        amountCents: 90_000,
        category: 'SALARY',
        billingDay: 14,
        notes: null,
      },
    })
  })
})

describe('dayChoices', () => {
  it('reaches into last month on the first', () => {
    expect(
      dayChoices(months, new Date(2027, 0, 1)).map((item) => item.date),
    ).toEqual([
      { year: 2027, month: 1, day: 1 },
      { year: 2026, month: 12, day: 31 },
    ])
  })

  it('leaves out days whose month was not added', () => {
    expect(dayChoices([{ year: 2026, month: 12 }], today)).toEqual([])
  })
})

describe('draftDateLabel', () => {
  it('adds the year only when it is not this year', () => {
    expect(draftDateLabel(blank.date, 'en', today)).toBe('Jan 14')
    expect(
      draftDateLabel({ year: 2026, month: 9, day: 5 }, 'en', today),
    ).toBe('Sep 5, 2026')
  })
})

describe('neighborMonth', () => {
  it('finds the closest added month and stops at the ends', () => {
    const december = { year: 2026, month: 12 }
    expect(neighborMonth(months, december, -1)).toEqual({
      year: 2026,
      month: 10,
    })
    expect(neighborMonth(months, december, 1)).toEqual({ year: 2027, month: 1 })
    expect(neighborMonth(months, { year: 2027, month: 1 }, 1)).toBeNull()
  })
})

describe('monthCells', () => {
  it('starts weeks on Monday', () => {
    const cells = monthCells({ year: 2027, month: 1 })
    expect(cells.leading).toBe(4)
    expect(cells.days).toHaveLength(31)
  })
})

describe('filterCategories', () => {
  it('matches part of the visible name', () => {
    const expenses = categoriesForDirection('EXPENSE')
    expect(filterCategories(expenses, ' drink')).toEqual(['FOOD'])
    expect(filterCategories(expenses, '')).toEqual(expenses)
    expect(filterCategories(expenses, 'zzz')).toEqual([])
  })
})

describe('labelChoices', () => {
  it('adds a new label once', () => {
    expect(labelChoices(['Coffee'], 'Gifts')).toEqual(['Coffee', 'Gifts'])
    expect(labelChoices(['Coffee'], 'coffee')).toEqual(['Coffee'])
    expect(labelChoices(['Coffee'], '')).toEqual(['Coffee'])
  })
})
