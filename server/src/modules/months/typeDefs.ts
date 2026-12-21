export const monthsTypeDefs = /* GraphQL */ `
  type MonthlySummary {
    incomeCents: Int!
    expenseCents: Int!
    leftCents: Int!
  }

  type Month {
    id: ID!
    year: Int!
    month: Int!
    label: String!
    bankBalanceCents: Int!
    savingsCents: Int!
    monthCapCents: Int
    items: [RecurringItem!]!
    transactions: [Transaction!]!
    budgets: [CategoryBudget!]!
    summary: MonthlySummary!
  }
`
