/** Root Query / Mutation fields — keep in sync when adding module operations. */
export const operationsTypeDefs = /* GraphQL */ `
  type Query {
    me: Me!
    months: [Month!]!
    monthByDate(year: Int!, month: Int!): Month
    settings: Settings!
    goals: [Goal!]!
    labels: [Label!]!
    exportAccountCsv: String!
  }

  type Mutation {
    createNextMonth: Month!
    deleteMonth(id: ID!): Boolean!
    createItem(monthId: ID!, input: ItemInput!): RecurringItem!
    updateItem(id: ID!, input: ItemInput!): RecurringItem!
    deleteItem(id: ID!): Boolean!
    setItemPaid(id: ID!, paid: Boolean!): RecurringItem!
    createTransaction(monthId: ID!, input: TransactionInput!): Transaction!
    updateTransaction(id: ID!, input: TransactionInput!): Transaction!
    deleteTransaction(id: ID!): Boolean!
    setCurrency(currency: String!): Settings!
    setAppearance(appearance: String!): Settings!
    setLanguage(language: String!): Settings!
    setMonthBalances(monthId: ID!, bankBalanceCents: Int!, savingsCents: Int!): Month!
    setMonthCap(monthId: ID!, amountCents: Int): Month!
    upsertCategoryBudget(monthId: ID!, category: Category!, amountCents: Int!): CategoryBudget!
    deleteCategoryBudget(id: ID!): Boolean!
    createGoal(input: GoalInput!): Goal!
    updateGoal(id: ID!, input: GoalInput!): Goal!
    deleteGoal(id: ID!): Boolean!
    importTransactions(rows: [ImportTransactionRow!]!): ImportTransactionsResult!
  }
`
