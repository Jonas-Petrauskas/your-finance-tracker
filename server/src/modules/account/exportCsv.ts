import { toCsv } from '../../lib/csv.js'
import { ensureSettings, prisma } from '../../db.js'

function money(cents: number | null | undefined) {
  if (cents == null) return ''
  return (cents / 100).toFixed(2)
}

function flag(value: boolean) {
  return value ? 'yes' : 'no'
}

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

  const rows: string[][] = [
    [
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
    ],
    [
      'settings',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      settings.currency,
    ],
  ]

  for (const month of months) {
    const year = String(month.year)
    const monthNumber = String(month.month)
    rows.push([
      'month',
      year,
      monthNumber,
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      money(month.bankBalanceCents),
      money(month.savingsCents),
      money(month.monthCapCents),
      '',
      '',
      '',
      '',
      '',
      '',
    ])

    for (const item of month.items) {
      rows.push([
        'scheduled',
        year,
        monthNumber,
        '',
        item.name,
        money(item.amountCents),
        '',
        item.category,
        '',
        item.notes ?? '',
        '',
        '',
        '',
        flag(item.active),
        flag(item.paid),
        item.billingDay == null ? '' : String(item.billingDay),
        item.direction,
        '',
        '',
      ])
    }

    for (const transaction of month.transactions) {
      const day = String(transaction.occurredOn).padStart(2, '0')
      rows.push([
        'transaction',
        year,
        monthNumber,
        `${month.year}-${String(month.month).padStart(2, '0')}-${day}`,
        transaction.name,
        money(transaction.amountCents),
        transaction.kind,
        transaction.category,
        transaction.label?.name ?? '',
        transaction.notes ?? '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
      ])
    }

    for (const budget of month.budgets) {
      rows.push([
        'budget',
        year,
        monthNumber,
        '',
        '',
        money(budget.amountCents),
        '',
        budget.category,
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
      ])
    }
  }

  for (const goal of goals) {
    rows.push([
      'goal',
      '',
      '',
      '',
      goal.name,
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      money(goal.targetCents),
      '',
    ])
  }

  return toCsv(rows)
}
