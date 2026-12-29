import type { Prisma } from '../../generated/prisma/index.js'
import { requireUser, type GraphQLContext } from '../../auth.js'
import { prisma } from '../../db.js'
import { resolveOwnedLabelId } from '../labels/resolvers.js'
import { buildAccountExportCsv } from './exportCsv.js'
import {
  validateImportRows,
  type ImportTransactionRow,
} from './validators.js'

function monthKey(year: number, month: number) {
  return `${year}-${month}`
}

export const accountResolvers = {
  Query: {
    exportAccountCsv: async (
      _: unknown,
      __: unknown,
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      return buildAccountExportCsv(user.id)
    },
  },
  Mutation: {
    importTransactions: async (
      _: unknown,
      { rows }: { rows: ImportTransactionRow[] },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      const parsed = validateImportRows(rows)
      const months = await prisma.month.findMany({
        where: { userId: user.id },
        select: { id: true, year: true, month: true },
      })
      const monthIds = new Map(
        months.map((month) => [monthKey(month.year, month.month), month.id]),
      )

      const creates: Prisma.TransactionUncheckedCreateInput[] = []
      for (const [index, row] of parsed.entries()) {
        const monthId = monthIds.get(monthKey(row.year, row.month))
        if (!monthId) {
          throw new Error(
            `Row ${index + 1}: Create ${row.year}-${String(row.month).padStart(2, '0')} before importing that date`,
          )
        }
        const { labelName, ...data } = row.data
        const labelId = await resolveOwnedLabelId(user.id, labelName)
        creates.push({
          ...data,
          monthId,
          labelId,
        })
      }

      await prisma.$transaction(
        creates.map((data) => prisma.transaction.create({ data })),
      )

      return { importedCount: creates.length }
    },
  },
}
