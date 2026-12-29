import { toCsv } from '../../lib/csv.js'
import { ensureSettings, prisma } from '../../db.js'

function money(cents: number | null | undefined) {
  if (cents == null) return ''
  return (cents / 100).toFixed(2)
}

function flag(value: boolean) {
  return value ? 'yes' : 'no'
}

const COLUMNS = [
  'record',
  'year',
  'month',
  'date',
  'name',
  'amount',
  'kind',
  'category',
  'label',
  'notes',
  'cash',
  'savings',
  'monthCap',
  'active',
  'paid',
  'billingDay',
  'direction',
  'target',
  'currency',
] as const

type ExportRow = { record: string } & Partial<
  Record<(typeof COLUMNS)[number], string>
>

export async function buildAccountExportCsv(userId: string) {
  const [settings, months, goals] = await Promise.all([
    ensureSettings(userId),
    prisma.month.findMany({
      where: { userId },
      orderBy: [{ year: 'asc' }, { month: 'asc' }],
      include: {
        items: { orderBy: { name: 'asc' } },
        transactions: {
          orderBy: [{ occurredOn: 'asc' }, { name: 'asc' }],
          include: { label: true },
        },
        budgets: { orderBy: { category: 'asc' } },
      },
    }),
    prisma.goal.findMany({
      where: { userId },
      orderBy: { name: 'asc' },
    }),
  ])

  const rows: ExportRow[] = [
    { record: 'settings', currency: settings.currency },
  ]

  for (const month of months) {
    const period = { year: String(month.year), month: String(month.month) }
    rows.push({
      record: 'month',
      ...period,
      cash: money(month.bankBalanceCents),
      savings: money(month.savingsCents),
      monthCap: money(month.monthCapCents),
    })

    for (const item of month.items) {
      rows.push({
        record: 'scheduled',
        ...period,
        name: item.name,
        amount: money(item.amountCents),
        category: item.category,
        notes: item.notes ?? '',
        active: flag(item.active),
        paid: flag(item.paid),
        billingDay: item.billingDay == null ? '' : String(item.billingDay),
        direction: item.direction,
      })
    }

    for (const transaction of month.transactions) {
      const day = String(transaction.occurredOn).padStart(2, '0')
      rows.push({
        record: 'transaction',
        ...period,
        date: `${month.year}-${String(month.month).padStart(2, '0')}-${day}`,
        name: transaction.name,
        amount: money(transaction.amountCents),
        kind: transaction.kind,
        category: transaction.category,
        label: transaction.label?.name ?? '',
        notes: transaction.notes ?? '',
      })
    }

    for (const budget of month.budgets) {
      rows.push({
        record: 'budget',
        ...period,
        amount: money(budget.amountCents),
        category: budget.category,
      })
    }
  }

  for (const goal of goals) {
    rows.push({
      record: 'goal',
      name: goal.name,
      target: money(goal.targetCents),
    })
  }

  return toCsv([
    [...COLUMNS],
    ...rows.map((row) => COLUMNS.map((column) => row[column] ?? '')),
  ])
}
