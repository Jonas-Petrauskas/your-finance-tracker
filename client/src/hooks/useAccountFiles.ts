import { useLazyQuery, useMutation } from '@apollo/client'
import {
  EXPORT_ACCOUNT_CSV,
  IMPORT_TRANSACTIONS,
} from '../graphql/operations'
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

export function useAccountFiles(year?: number, month?: number) {
  const [exportCsv, exportState] = useLazyQuery<{ exportAccountCsv: string }>(
    EXPORT_ACCOUNT_CSV,
    { fetchPolicy: 'network-only' },
  )
  const [importRows, importState] = useMutation(IMPORT_TRANSACTIONS, {
    refetchQueries: homeAndMonthRefetch(year, month),
  })

  async function downloadCsv() {
    const result = await exportCsv()
    const csv = result.data?.exportAccountCsv
    if (!csv) {
      throw new Error('Could not export this account')
    }
    const stamp = new Date().toISOString().slice(0, 10)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `finance-tracker-${stamp}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  async function importSelected(rows: ImportRowInput[]) {
    const result = await importRows({ variables: { rows } })
    return result.data?.importTransactions.importedCount ?? 0
  }

  return {
    downloadCsv,
    importSelected,
    exporting: exportState.loading,
    importing: importState.loading,
  }
}
