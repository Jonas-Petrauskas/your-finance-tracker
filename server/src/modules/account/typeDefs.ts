export const accountTypeDefs = /* GraphQL */ `
  input ImportTransactionRow {
    date: String!
    name: String!
    amountCents: Int!
    kind: TransactionKind!
    category: Category!
    labelName: String
    notes: String
  }

  type ImportTransactionsResult {
    importedCount: Int!
  }
`
