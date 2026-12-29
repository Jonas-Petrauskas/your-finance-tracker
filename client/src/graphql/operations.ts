import { gql } from '@apollo/client'

const ITEM_FIELDS = `
  id
  monthId
  name
  amountCents
  direction
  category
  billingDay
  notes
  active
  paid
`

const TRANSACTION_FIELDS = `
  id
  monthId
  kind
  name
  amountCents
  category
  occurredOn
  notes
  label {
    id
    name
  }
`

const MONTH_SUMMARY_FIELDS = `
  incomeCents
  expenseCents
  leftCents
`

const MONTH_LIST_FIELDS = `
  id
  year
  month
  label
  bankBalanceCents
  savingsCents
  summary {
    ${MONTH_SUMMARY_FIELDS}
  }
`

export const GET_HOME = gql`
  query GetHome {
    months {
      ${MONTH_LIST_FIELDS}
    }
    settings {
      currency
      appearance
      language
    }
  }
`

/**
 * Every month with its entries, for search on Home. Settings has no id, so ask
 * for all of its fields: a partial copy would replace the cached one.
 */
export const GET_HOME_SEARCH = gql`
  query GetHomeSearch {
    months {
      id
      year
      month
      label
      items {
        ${ITEM_FIELDS}
      }
      transactions {
        ${TRANSACTION_FIELDS}
      }
    }
    settings {
      currency
      appearance
      language
    }
  }
`

export const GET_MONTH = gql`
  query GetMonth($year: Int!, $month: Int!) {
    monthByDate(year: $year, month: $month) {
      id
      year
      month
      label
      bankBalanceCents
      savingsCents
      monthCapCents
      items {
        ${ITEM_FIELDS}
      }
      transactions {
        ${TRANSACTION_FIELDS}
      }
      budgets {
        id
        category
        amountCents
      }
      summary {
        ${MONTH_SUMMARY_FIELDS}
      }
    }
    settings {
      currency
      appearance
      language
    }
    goals {
      id
      name
      targetCents
    }
  }
`

export const CREATE_NEXT_MONTH = gql`
  mutation CreateNextMonth {
    createNextMonth {
      ${MONTH_LIST_FIELDS}
    }
  }
`

export const DELETE_MONTH = gql`
  mutation DeleteMonth($id: ID!) {
    deleteMonth(id: $id)
  }
`

export const CREATE_ITEM = gql`
  mutation CreateItem($monthId: ID!, $input: ItemInput!) {
    createItem(monthId: $monthId, input: $input) {
      ${ITEM_FIELDS}
    }
  }
`

export const UPDATE_ITEM = gql`
  mutation UpdateItem($id: ID!, $input: ItemInput!) {
    updateItem(id: $id, input: $input) {
      ${ITEM_FIELDS}
    }
  }
`

export const DELETE_ITEM = gql`
  mutation DeleteItem($id: ID!) {
    deleteItem(id: $id)
  }
`

export const SET_ITEM_PAID = gql`
  mutation SetItemPaid($id: ID!, $paid: Boolean!) {
    setItemPaid(id: $id, paid: $paid) {
      ${ITEM_FIELDS}
    }
  }
`

export const CREATE_TRANSACTION = gql`
  mutation CreateTransaction($monthId: ID!, $input: TransactionInput!) {
    createTransaction(monthId: $monthId, input: $input) {
      ${TRANSACTION_FIELDS}
    }
  }
`

export const UPDATE_TRANSACTION = gql`
  mutation UpdateTransaction($id: ID!, $input: TransactionInput!) {
    updateTransaction(id: $id, input: $input) {
      ${TRANSACTION_FIELDS}
    }
  }
`

export const DELETE_TRANSACTION = gql`
  mutation DeleteTransaction($id: ID!) {
    deleteTransaction(id: $id)
  }
`

export const GET_LABELS = gql`
  query GetLabels {
    labels {
      id
      name
    }
  }
`

export const SET_CURRENCY = gql`
  mutation SetCurrency($currency: String!) {
    setCurrency(currency: $currency) {
      currency
      appearance
      language
    }
  }
`

export const SET_APPEARANCE = gql`
  mutation SetAppearance($appearance: String!) {
    setAppearance(appearance: $appearance) {
      currency
      appearance
      language
    }
  }
`

export const SET_LANGUAGE = gql`
  mutation SetLanguage($language: String!) {
    setLanguage(language: $language) {
      currency
      appearance
      language
    }
  }
`

export const SET_MONTH_BALANCES = gql`
  mutation SetMonthBalances(
    $monthId: ID!
    $bankBalanceCents: Int!
    $savingsCents: Int!
  ) {
    setMonthBalances(
      monthId: $monthId
      bankBalanceCents: $bankBalanceCents
      savingsCents: $savingsCents
    ) {
      id
      bankBalanceCents
      savingsCents
    }
  }
`

export const SET_MONTH_CAP = gql`
  mutation SetMonthCap($monthId: ID!, $amountCents: Int) {
    setMonthCap(monthId: $monthId, amountCents: $amountCents) {
      id
      monthCapCents
    }
  }
`

export const UPSERT_CATEGORY_BUDGET = gql`
  mutation UpsertCategoryBudget(
    $monthId: ID!
    $category: Category!
    $amountCents: Int!
  ) {
    upsertCategoryBudget(
      monthId: $monthId
      category: $category
      amountCents: $amountCents
    ) {
      id
      category
      amountCents
    }
  }
`

export const DELETE_CATEGORY_BUDGET = gql`
  mutation DeleteCategoryBudget($id: ID!) {
    deleteCategoryBudget(id: $id)
  }
`

export const CREATE_GOAL = gql`
  mutation CreateGoal($input: GoalInput!) {
    createGoal(input: $input) {
      id
      name
      targetCents
    }
  }
`

export const UPDATE_GOAL = gql`
  mutation UpdateGoal($id: ID!, $input: GoalInput!) {
    updateGoal(id: $id, input: $input) {
      id
      name
      targetCents
    }
  }
`

export const DELETE_GOAL = gql`
  mutation DeleteGoal($id: ID!) {
    deleteGoal(id: $id)
  }
`

export const EXPORT_ACCOUNT_CSV = gql`
  query ExportAccountCsv {
    exportAccountCsv
  }
`

export const IMPORT_TRANSACTIONS = gql`
  mutation ImportTransactions($rows: [ImportTransactionRow!]!) {
    importTransactions(rows: $rows) {
      importedCount
    }
  }
`
