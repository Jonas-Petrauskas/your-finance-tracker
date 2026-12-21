import type { Category } from '../../generated/prisma/index.js'
import { requireUser, type GraphQLContext } from '../../auth.js'
import { prisma } from '../../db.js'
import { requireOwnedBudget, requireOwnedMonth } from '../authz.js'
import {
  validateBudgetAmount,
  validateBudgetCategory,
} from './validators.js'

export const budgetsResolvers = {
  Month: {
    budgets: (parent: { id: string }) =>
      prisma.categoryBudget.findMany({
        where: { monthId: parent.id },
        orderBy: { category: 'asc' },
      }),
  },
  Mutation: {
    setMonthCap: async (
      _: unknown,
      { monthId, amountCents }: { monthId: string; amountCents: number | null },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      await requireOwnedMonth(user.id, monthId)
      return prisma.month.update({
        where: { id: monthId },
        data: {
          monthCapCents:
            amountCents == null ? null : validateBudgetAmount(amountCents),
        },
      })
    },
    upsertCategoryBudget: async (
      _: unknown,
      {
        monthId,
        category,
        amountCents,
      }: { monthId: string; category: Category; amountCents: number },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      await requireOwnedMonth(user.id, monthId)
      const nextCategory = validateBudgetCategory(category)
      const nextAmount = validateBudgetAmount(amountCents)
      return prisma.categoryBudget.upsert({
        where: {
          monthId_category: { monthId, category: nextCategory },
        },
        create: {
          monthId,
          category: nextCategory,
          amountCents: nextAmount,
        },
        update: { amountCents: nextAmount },
      })
    },
    deleteCategoryBudget: async (
      _: unknown,
      { id }: { id: string },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      await requireOwnedBudget(user.id, id)
      await prisma.categoryBudget.delete({ where: { id } })
      return true
    },
  },
}
