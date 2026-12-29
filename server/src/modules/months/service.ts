import { prisma } from '../../db.js'
import { monthLabel, nextYearMonth } from '../../lib/dates.js'
import { computeMonthSummary } from './summary.js'

export async function summarizeMonth(monthId: string) {
  const [items, transactions] = await Promise.all([
    prisma.recurringItem.findMany({
      where: { monthId },
      select: { amountCents: true, direction: true, active: true },
    }),
    prisma.transaction.findMany({
      where: { monthId },
      select: { amountCents: true, kind: true },
    }),
  ])
  return computeMonthSummary(items, transactions)
}

export async function createNextMonthForUser(userId: string) {
  const latest = await prisma.month.findFirst({
    where: { userId },
    orderBy: [{ year: 'desc' }, { month: 'desc' }],
    include: { items: true, budgets: true },
  })

  if (!latest) {
    const now = new Date()
    return prisma.month.create({
      data: {
        userId,
        year: now.getFullYear(),
        month: now.getMonth() + 1,
        bankBalanceCents: 0,
        savingsCents: 0,
      },
    })
  }

  const next = nextYearMonth(latest.year, latest.month)
  const existing = await prisma.month.findUnique({
    where: {
      userId_year_month: {
        userId,
        year: next.year,
        month: next.month,
      },
    },
  })
  if (existing) {
    throw new Error(`${monthLabel(next.year, next.month)} already exists`)
  }

  const sourceItems = latest.items.map((item) => ({
    name: item.name,
    amountCents: item.amountCents,
    direction: item.direction,
    category: item.category,
    billingDay: item.billingDay,
    notes: item.notes,
    active: item.active,
    paid: false,
  }))

  return prisma.month.create({
    data: {
      userId,
      year: next.year,
      month: next.month,
      bankBalanceCents: latest.bankBalanceCents,
      savingsCents: latest.savingsCents,
      monthCapCents: latest.monthCapCents,
      items: { create: sourceItems },
      budgets: {
        create: latest.budgets.map((budget) => ({
          category: budget.category,
          amountCents: budget.amountCents,
        })),
      },
    },
  })
}
