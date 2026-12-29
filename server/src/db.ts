import { PrismaClient } from './generated/prisma/index.js'

export const prisma = new PrismaClient()

export async function ensureSettings(userId: string) {
  return prisma.settings.upsert({
    where: { userId },
    create: { userId, currency: 'EUR' },
    update: {},
  })
}
