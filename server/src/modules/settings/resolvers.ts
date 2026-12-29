import { requireUser, type GraphQLContext } from '../../auth.js'
import { ensureSettings, prisma } from '../../db.js'
import { validateCurrency } from '../../lib/money.js'
import { validateAppearance, validateLanguage } from './validators.js'

type SettingsPatch = {
  currency?: string
  appearance?: string
  language?: string
}

function saveSettings(userId: string, patch: SettingsPatch) {
  return prisma.settings.upsert({
    where: { userId },
    create: { userId, ...patch },
    update: patch,
  })
}

export const settingsResolvers = {
  Query: {
    settings: (_: unknown, __: unknown, ctx: GraphQLContext) => {
      const user = requireUser(ctx)
      return ensureSettings(user.id)
    },
  },
  Mutation: {
    setCurrency: (
      _: unknown,
      { currency }: { currency: string },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      return saveSettings(user.id, { currency: validateCurrency(currency) })
    },
    setAppearance: (
      _: unknown,
      { appearance }: { appearance: string },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      return saveSettings(user.id, {
        appearance: validateAppearance(appearance),
      })
    },
    setLanguage: (
      _: unknown,
      { language }: { language: string },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      return saveSettings(user.id, { language: validateLanguage(language) })
    },
  },
}
