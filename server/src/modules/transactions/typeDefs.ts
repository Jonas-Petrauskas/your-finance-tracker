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
    label: Label
  }

  input TransactionInput {
    kind: TransactionKind!
    name: String!
    amountCents: Int!
    category: Category
    occurredOn: Int!
    notes: String
    labelName: String
  }
`
