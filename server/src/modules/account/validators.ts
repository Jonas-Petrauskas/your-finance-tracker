import type { Category, TransactionKind } from '../../generated/prisma/index.js'
import { daysInMonth, validateYearMonth } from '../../lib/dates.js'
import { validateOptionalLabelName } from '../labels/validators.js'
import {
  validateTransactionInput,
  type TransactionInput,
} from '../transactions/validators.js'

export const IMPORT_ROW_LIMIT = 500

export type ImportTransactionRow = {
  date: string
  name: string
  amountCents: number
  kind: TransactionKind
  category: Category
  labelName?: string | null
  notes?: string | null
}

export function parseImportDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim())
  if (!match) {
    throw new Error('Date must be YYYY-MM-DD')
  }
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  validateYearMonth(year, month)
  const lastDay = daysInMonth(year, month)
  if (!Number.isInteger(day) || day < 1 || day > lastDay) {
    throw new Error(`Day must be an integer from 1 to ${lastDay}`)
  }
  return { year, month, occurredOn: day }
}

export function validateImportRow(row: ImportTransactionRow) {
  const { year, month, occurredOn } = parseImportDate(row.date)
  const input: TransactionInput = {
    kind: row.kind,
    name: row.name,
    amountCents: row.amountCents,
    category: row.category,
    occurredOn,
    notes: row.notes,
    labelName: validateOptionalLabelName(row.labelName),
  }
  return {
    year,
    month,
    data: validateTransactionInput(input, year, month),
  }
}

export function validateImportRows(rows: ImportTransactionRow[]) {
  if (rows.length === 0) {
    throw new Error('Choose at least one row to import')
  }
  if (rows.length > IMPORT_ROW_LIMIT) {
    throw new Error(`Import ${IMPORT_ROW_LIMIT} rows or fewer`)
  }
  return rows.map((row, index) => {
    try {
      return validateImportRow(row)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Invalid row'
      throw new Error(`Row ${index + 1}: ${message}`)
    }
  })
}
