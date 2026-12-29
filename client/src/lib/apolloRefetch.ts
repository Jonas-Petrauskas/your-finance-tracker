import type { InternalRefetchQueriesInclude } from '@apollo/client'
import { GET_HOME, GET_LABELS, GET_MONTH } from '../graphql/operations'

export function monthRefetch(year: number, month: number) {
  return { query: GET_MONTH, variables: { year, month } }
}

export function homeAndMonthRefetch(
  year?: number,
  month?: number,
): InternalRefetchQueriesInclude {
  return [
    { query: GET_HOME },
    ...(year != null && month != null ? [monthRefetch(year, month)] : []),
    { query: GET_LABELS },
  ]
}
