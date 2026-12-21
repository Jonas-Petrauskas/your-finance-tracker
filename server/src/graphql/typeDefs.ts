import { operationsTypeDefs } from './operations.js'
import { sharedTypeDefs } from '../modules/shared/typeDefs.js'
import { meTypeDefs } from '../modules/me/typeDefs.js'
import { monthsTypeDefs } from '../modules/months/typeDefs.js'
import { itemsTypeDefs } from '../modules/items/typeDefs.js'
import { transactionsTypeDefs } from '../modules/transactions/typeDefs.js'
import { goalsTypeDefs } from '../modules/goals/typeDefs.js'
import { budgetsTypeDefs } from '../modules/budgets/typeDefs.js'
import { labelsTypeDefs } from '../modules/labels/typeDefs.js'
import { settingsTypeDefs } from '../modules/settings/typeDefs.js'
import { accountTypeDefs } from '../modules/account/typeDefs.js'

export const typeDefs = [
  sharedTypeDefs,
  meTypeDefs,
  monthsTypeDefs,
  itemsTypeDefs,
  transactionsTypeDefs,
  goalsTypeDefs,
  budgetsTypeDefs,
  labelsTypeDefs,
  settingsTypeDefs,
  accountTypeDefs,
  operationsTypeDefs,
].join('\n')
