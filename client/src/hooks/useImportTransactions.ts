import { useMutation } from '@apollo/client'
import { IMPORT_TRANSACTIONS } from '../graphql/operations'
import { homeAndMonthRefetch } from '../lib/apolloRefetch'

type ImportRowInput = {
  date: string
  name: string
  amountCents: number
  kind: string
  category: string
  labelName: string | null
  notes: string | null
}

export function useImportTransactions(year?: number, month?: number) {
  const [importRows, importState] = useMutation(IMPORT_TRANSACTIONS, {
    refetchQueries: homeAndMonthRefetch(year, month),
  })

  async function importSelected(rows: ImportRowInput[]) {
    const result = await importRows({ variables: { rows } })
    return result.data?.importTransactions.importedCount ?? 0
  }

  return {
    importSelected,
    importing: importState.loading,
  }
}
