import type { Prisma } from '../../generated/prisma/index.js'
import { requireUser, type GraphQLContext } from '../../auth.js'
import { prisma } from '../../db.js'
import { requireOwnedMonth, requireOwnedTransaction } from '../authz.js'
import {
  validateTransactionInput,
  type TransactionInput,
} from './validators.js'

export const transactionsResolvers = {
  Mutation: {
    createTransaction: async (
      _: unknown,
      { monthId, input }: { monthId: string; input: TransactionInput },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      const month = await requireOwnedMonth(user.id, monthId)
      const data = validateTransactionInput(input, month.year, month.month)
      return prisma.transaction.create({
        data: {
          ...data,
          monthId,
        } satisfies Prisma.TransactionUncheckedCreateInput,
      })
    },
    updateTransaction: async (
      _: unknown,
      { id, input }: { id: string; input: TransactionInput },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      const transaction = await requireOwnedTransaction(user.id, id)
      const month = await requireOwnedMonth(user.id, transaction.monthId)
      const data = validateTransactionInput(input, month.year, month.month)
      return prisma.transaction.update({ where: { id }, data })
    },
    deleteTransaction: async (
      _: unknown,
      { id }: { id: string },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      await requireOwnedTransaction(user.id, id)
      await prisma.transaction.delete({ where: { id } })
      return true
    },
  },
}
