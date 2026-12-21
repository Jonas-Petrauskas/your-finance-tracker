import type { Prisma } from '../../generated/prisma/index.js'
import { requireUser, type GraphQLContext } from '../../auth.js'
import { prisma } from '../../db.js'
import { requireOwnedMonth, requireOwnedTransaction } from '../authz.js'
import { resolveOwnedLabelId } from '../labels/resolvers.js'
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
      const { labelName, ...data } = validateTransactionInput(
        input,
        month.year,
        month.month,
      )
      const labelId = await resolveOwnedLabelId(user.id, labelName)
      return prisma.transaction.create({
        data: {
          ...data,
          monthId,
          labelId,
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
      const { labelName, ...data } = validateTransactionInput(
        input,
        month.year,
        month.month,
      )
      const labelId = await resolveOwnedLabelId(user.id, labelName)
      return prisma.transaction.update({
        where: { id },
        data: { ...data, labelId },
      })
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
