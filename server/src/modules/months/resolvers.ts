import { requireUser, type GraphQLContext } from '../../auth.js'
import { prisma } from '../../db.js'
import { monthLabel, validateYearMonth } from '../../lib/dates.js'
import { validateBankBalance } from '../../lib/money.js'
import { requireOwnedMonth } from '../authz.js'
import { createNextMonthForUser, summarizeMonth } from './service.js'

export type MonthRow = {
  id: string
  year: number
  month: number
  bankBalanceCents: number
  savingsCents: number
}

export const monthsResolvers = {
  Month: {
    label: (parent: MonthRow) => monthLabel(parent.year, parent.month),
    items: (parent: MonthRow) =>
      prisma.recurringItem.findMany({
        where: { monthId: parent.id },
        orderBy: [{ direction: 'asc' }, { category: 'asc' }, { name: 'asc' }],
      }),
    transactions: (parent: MonthRow) =>
      prisma.transaction.findMany({
        where: { monthId: parent.id },
        orderBy: [{ occurredOn: 'desc' }, { name: 'asc' }],
      }),
    summary: (parent: MonthRow) => summarizeMonth(parent.id),
  },
  Query: {
    months: (_: unknown, __: unknown, ctx: GraphQLContext) => {
      const user = requireUser(ctx)
      return prisma.month.findMany({
        where: { userId: user.id },
        orderBy: [{ year: 'desc' }, { month: 'desc' }],
      })
    },
    monthByDate: (
      _: unknown,
      { year, month }: { year: number; month: number },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      validateYearMonth(year, month)
      return prisma.month.findUnique({
        where: {
          userId_year_month: { userId: user.id, year, month },
        },
      })
    },
  },
  Mutation: {
    createNextMonth: async (
      _: unknown,
      __: unknown,
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      return createNextMonthForUser(user.id)
    },
    deleteMonth: async (
      _: unknown,
      { id }: { id: string },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      await requireOwnedMonth(user.id, id)
      await prisma.month.delete({ where: { id } })
      return true
    },
    setMonthBalances: async (
      _: unknown,
      {
        monthId,
        bankBalanceCents,
        savingsCents,
      }: {
        monthId: string
        bankBalanceCents: number
        savingsCents: number
      },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      await requireOwnedMonth(user.id, monthId)
      return prisma.month.update({
        where: { id: monthId },
        data: {
          bankBalanceCents: validateBankBalance(bankBalanceCents),
          savingsCents: validateBankBalance(savingsCents),
        },
      })
    },
  },
}
