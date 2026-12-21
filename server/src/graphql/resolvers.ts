import { meResolvers } from '../modules/me/resolvers.js'
import { monthsResolvers } from '../modules/months/resolvers.js'
import { itemsResolvers } from '../modules/items/resolvers.js'
import { transactionsResolvers } from '../modules/transactions/resolvers.js'
import { goalsResolvers } from '../modules/goals/resolvers.js'
import { budgetsResolvers } from '../modules/budgets/resolvers.js'
import { labelsResolvers } from '../modules/labels/resolvers.js'
import { settingsResolvers } from '../modules/settings/resolvers.js'
import { accountResolvers } from '../modules/account/resolvers.js'

type ResolverMap = Record<string, Record<string, unknown>>

function mergeResolvers(...maps: ResolverMap[]): ResolverMap {
  const out: ResolverMap = {}
  for (const map of maps) {
    for (const [typeName, fields] of Object.entries(map)) {
      out[typeName] = { ...out[typeName], ...fields }
    }
  }
  return out
}

export const resolvers = mergeResolvers(
  meResolvers,
  monthsResolvers,
  itemsResolvers,
  transactionsResolvers,
  goalsResolvers,
  budgetsResolvers,
  labelsResolvers,
  settingsResolvers,
  accountResolvers,
)
