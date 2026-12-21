import { useLazyQuery } from '@apollo/client'
import { EXPORT_ACCOUNT_CSV } from '../graphql/operations'

export function useExportAccountCsv() {
  const [exportCsv, exportState] = useLazyQuery<{ exportAccountCsv: string }>(
    EXPORT_ACCOUNT_CSV,
    { fetchPolicy: 'network-only' },
  )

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

  return {
    downloadCsv,
    exporting: exportState.loading,
  }
}
