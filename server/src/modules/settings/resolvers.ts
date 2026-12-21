import { requireUser, type GraphQLContext } from '../../auth.js'
import { ensureSettings, prisma } from '../../db.js'
import { validateCurrency } from '../../lib/money.js'
import { validateAppearance, validateLanguage } from './validators.js'

function settingsPayload(settings: {
  currency: string
  appearance: string
  language: string
}) {
  return {
    currency: settings.currency,
    appearance: settings.appearance,
    language: settings.language,
  }
}

export const settingsResolvers = {
  Query: {
    settings: async (_: unknown, __: unknown, ctx: GraphQLContext) => {
      const user = requireUser(ctx)
      const settings = await ensureSettings(user.id)
      return settingsPayload(settings)
    },
  },
  Mutation: {
    setCurrency: async (
      _: unknown,
      { currency }: { currency: string },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      const code = validateCurrency(currency)
      const settings = await prisma.settings.upsert({
        where: { userId: user.id },
        create: { userId: user.id, currency: code },
        update: { currency: code },
      })
      return settingsPayload(settings)
    },
    setAppearance: async (
      _: unknown,
      { appearance }: { appearance: string },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      const value = validateAppearance(appearance)
      const settings = await prisma.settings.upsert({
        where: { userId: user.id },
        create: { userId: user.id, appearance: value },
        update: { appearance: value },
      })
      return settingsPayload(settings)
    },
    setLanguage: async (
      _: unknown,
      { language }: { language: string },
      ctx: GraphQLContext,
    ) => {
      const user = requireUser(ctx)
      const value = validateLanguage(language)
      const settings = await prisma.settings.upsert({
        where: { userId: user.id },
        create: { userId: user.id, language: value },
        update: { language: value },
      })
      return settingsPayload(settings)
    },
  },
}
