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
    items: [RecurringItem!]!
    transactions: [Transaction!]!
    summary: MonthlySummary!
  }
`
