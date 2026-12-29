import { requireUser, type GraphQLContext } from '../../auth.js'
import { prisma } from '../../db.js'
import { ensureStarterLabels } from './ensureStarterLabels.js'
import { validateLabelName } from './validators.js'

export async function resolveOwnedLabelId(
  userId: string,
  labelName: string | null,
) {
  if (labelName == null) return null
  const name = validateLabelName(labelName)
  const existing = await prisma.label.findFirst({
    where: { userId, name: { equals: name, mode: 'insensitive' } },
  })
  if (existing) return existing.id
  const created = await prisma.label.create({
    data: { userId, name },
  })
  return created.id
}

export const labelsResolvers = {
  Transaction: {
    label: (parent: { labelId: string | null }) =>
      parent.labelId
        ? prisma.label.findUnique({ where: { id: parent.labelId } })
        : null,
  },
  Query: {
    labels: async (_: unknown, __: unknown, ctx: GraphQLContext) => {
      const user = requireUser(ctx)
      await ensureStarterLabels(user.id)
      return prisma.label.findMany({
        where: { userId: user.id },
        orderBy: { name: 'asc' },
      })
    },
  },
}
