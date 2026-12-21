export const transactionsTypeDefs = /* GraphQL */ `
  type Transaction {
    id: ID!
    monthId: ID!
    kind: TransactionKind!
    name: String!
    amountCents: Int!
    category: Category!
    occurredOn: Int!
    notes: String
  }

  input TransactionInput {
    kind: TransactionKind!
    name: String!
    amountCents: Int!
    category: Category
    occurredOn: Int!
    notes: String
  }
`
