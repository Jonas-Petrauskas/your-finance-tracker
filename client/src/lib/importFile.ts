import { amountToCents } from './format'
import { parseCsv } from './csv'
import { daysInMonth } from './runway'
import {
  categoriesForTransactionKind,
  categoryLabel,
  type Category,
  type TransactionKind,
} from './types'
import { readXlsxRows } from './xlsxRows'

export const IMPORT_COLUMNS = [
  'date',
  'name',
  'amount',
  'kind',
  'category',
] as const

const IMPORT_OPTIONAL_COLUMNS = ['label', 'notes'] as const

export const IMPORT_EXAMPLE_ROW = [
  '2026-12-21',
  'Coffee',
  '3.00',
  'EXPENSE',
  'FOOD',
]

export type ImportPreviewRow = {
  rowNumber: number
  date: string
  name: string
  amount: string
  kind: string
  category: string
  label: string
  notes: string
  error: string | null
  input: {
    date: string
    name: string
    amountCents: number
    kind: TransactionKind
    category: Category
    labelName: string | null
    notes: string | null
  } | null
}

/** Names from before the longer category list, so older exports still import. */
const OLD_CATEGORIES: Record<string, Category> = {
  DRINKS: 'FOOD',
  RENT: 'HOME',
  BANK: 'BILL',
  INCOME: 'EXTRA_INCOME',
  GOVERNMENT: 'EXTRA_INCOME',
  BILLS: 'BILL',
}

function headerKey(value: string) {
  return value.trim().toLowerCase()
}

function parseKind(value: string): TransactionKind | null {
  const key = value.trim().toUpperCase()
  if (key === 'INCOME' || key === 'IN') return 'INCOME'
  if (key === 'EXPENSE' || key === 'EXPENSES' || key === 'OUT') return 'EXPENSE'
  if (key === 'TRANSFER') return 'TRANSFER'
  return null
}

function parseCategory(value: string, kind: TransactionKind): Category | null {
  const trimmed = value.trim()
  if (!trimmed) return kind === 'TRANSFER' ? 'OTHER' : null
  const allowed = categoriesForTransactionKind(kind)
  const typed = trimmed.toUpperCase()
  const upper = OLD_CATEGORIES[typed] ?? (typed as Category)
  if (allowed.includes(upper)) return upper
  return (
    allowed.find(
      (category) =>
        categoryLabel(category).toLowerCase() === trimmed.toLowerCase(),
    ) ?? null
  )
}

function parseDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim())
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  if (month < 1 || month > 12) return null
  if (day < 1 || day > daysInMonth(year, month)) return null
  return { year, month, date: `${match[1]}-${match[2]}-${match[3]}` }
}

export function previewImportRows(
  table: string[][],
  months: Array<{ year: number; month: number }>,
): { missingColumns: string[]; rows: ImportPreviewRow[] } {
  if (table.length === 0) {
    return { missingColumns: [...IMPORT_COLUMNS], rows: [] }
  }
  const headers = table[0].map(headerKey)
  const missingColumns = IMPORT_COLUMNS.filter(
    (column) => !headers.includes(column),
  )
  if (missingColumns.length > 0) {
    return { missingColumns, rows: [] }
  }

  const index = Object.fromEntries(
    [...IMPORT_COLUMNS, ...IMPORT_OPTIONAL_COLUMNS].map((column) => [
      column,
      headers.indexOf(column),
    ]),
  ) as Record<
    | (typeof IMPORT_COLUMNS)[number]
    | (typeof IMPORT_OPTIONAL_COLUMNS)[number],
    number
  >

  const monthKeys = new Set(months.map((month) => `${month.year}-${month.month}`))
  const rows = table.slice(1).map((cells, offset) => {
    const read = (column: keyof typeof index) =>
      index[column] >= 0 ? (cells[index[column]] ?? '').trim() : ''
    const date = read('date')
    const name = read('name')
    const amount = read('amount')
    const kindValue = read('kind')
    const categoryValue = read('category')
    const label = read('label')
    const notes = read('notes')
    const row: ImportPreviewRow = {
      rowNumber: offset + 2,
      date,
      name,
      amount,
      kind: kindValue,
      category: categoryValue,
      label,
      notes,
      error: null,
      input: null,
    }

    const parsedDate = parseDate(date)
    if (!parsedDate) {
      row.error = 'Date must be YYYY-MM-DD'
      return row
    }
    if (!monthKeys.has(`${parsedDate.year}-${parsedDate.month}`)) {
      row.error = `Create ${parsedDate.year}-${String(parsedDate.month).padStart(2, '0')} before importing that date`
      return row
    }
    if (!name) {
      row.error = 'Name is required'
      return row
    }
    const amountCents = amountToCents(amount)
    if (amountCents == null) {
      row.error = 'Enter a positive amount'
      return row
    }
    const kind = parseKind(kindValue)
    if (!kind) {
      row.error = 'Kind must be INCOME, EXPENSE, or TRANSFER'
      return row
    }
    const category = parseCategory(categoryValue, kind)
    if (!category) {
      row.error = 'Choose a category that matches this kind'
      return row
    }
    if (label.length > 32) {
      row.error = 'Label must be 32 characters or fewer'
      return row
    }

    row.input = {
      date: parsedDate.date,
      name,
      amountCents,
      kind,
      category,
      labelName: label || null,
      notes: notes || null,
    }
    return row
  })

  return { missingColumns, rows }
}

export async function readImportTable(file: File) {
  const name = file.name.toLowerCase()
  if (name.endsWith('.csv')) {
    return parseCsv(await file.text())
  }
  if (name.endsWith('.xlsx')) {
    return readXlsxRows(await file.arrayBuffer())
  }
  throw new Error('Choose a CSV or XLSX file')
}
