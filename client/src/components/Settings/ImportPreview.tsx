import { useTranslation } from 'react-i18next'
import type { ImportPreviewRow } from '../../lib/importFile'

type Props = {
  rows: ImportPreviewRow[]
  selected: Set<number>
  onToggle: (rowNumber: number) => void
}

export function ImportPreview({ rows, selected, onToggle }: Props) {
  const { t } = useTranslation()

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left text-[13px] leading-5">
        <thead>
          <tr className="text-[var(--muted)]">
            <th className="py-2 pr-3 font-semibold">{t('settings.import.include')}</th>
            <th className="py-2 pr-3 font-semibold">{t('settings.import.row')}</th>
            <th className="py-2 pr-3 font-semibold">date</th>
            <th className="py-2 pr-3 font-semibold">name</th>
            <th className="py-2 pr-3 font-semibold">amount</th>
            <th className="py-2 pr-3 font-semibold">kind</th>
            <th className="py-2 pr-3 font-semibold">category</th>
            <th className="py-2 font-semibold">{t('settings.import.problem')}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const canImport = row.input != null
            return (
              <tr key={row.rowNumber} className="border-t border-[var(--line)]">
                <td className="py-2 pr-3">
                  <label className="inline-flex min-h-11 min-w-11 items-center justify-center">
                    <input
                      type="checkbox"
                      className="size-4"
                      checked={canImport && selected.has(row.rowNumber)}
                      disabled={!canImport}
                      onChange={() => onToggle(row.rowNumber)}
                      aria-label={t('settings.import.includeRow', {
                        row: row.rowNumber,
                      })}
                    />
                  </label>
                </td>
                <td className="py-2 pr-3 tabular-nums text-[var(--muted)]">
                  {row.rowNumber}
                </td>
                <td className="py-2 pr-3 text-[var(--ink)]">{row.date}</td>
                <td className="py-2 pr-3 text-[var(--ink)]">{row.name}</td>
                <td className="py-2 pr-3 tabular-nums text-[var(--ink)]">
                  {row.amount}
                </td>
                <td className="py-2 pr-3 text-[var(--ink)]">{row.kind}</td>
                <td className="py-2 pr-3 text-[var(--ink)]">{row.category}</td>
                <td className="py-2 text-[var(--muted)]">
                  {row.error ?? t('settings.import.ready')}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
