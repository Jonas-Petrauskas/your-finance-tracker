import { prisma } from '../../db.js'
import { STARTER_LABELS } from './validators.js'

export async function ensureStarterLabels(userId: string) {
  await Promise.all(
    STARTER_LABELS.map((name) =>
      prisma.label.upsert({
        where: { userId_name: { userId, name } },
        create: { userId, name },
        update: {},
      }),
    ),
  )
}
