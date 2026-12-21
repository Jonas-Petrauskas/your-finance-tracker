import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useExportAccountCsv } from '../../hooks/useExportAccountCsv'
import { graphqlErrorMessage } from '../../lib/format'

export function AccountExportSetting() {
  const { t } = useTranslation()
  const { downloadCsv, exporting } = useExportAccountCsv()
  const [exportError, setExportError] = useState<string | null>(null)

  async function onExport() {
    setExportError(null)
    try {
      await downloadCsv()
    } catch (error) {
      setExportError(graphqlErrorMessage(error, t('settings.export.saveError')))
    }
  }

  return (
    <section className="flex flex-col gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-5">
      <h2 className="text-[16px] font-bold text-[var(--ink)]">
        {t('settings.export.title')}
      </h2>
      <p className="text-[13px] leading-5 text-[var(--muted)]">
        {t('settings.export.hint')}
      </p>
      <button
        type="button"
        disabled={exporting}
        onClick={() => void onExport()}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-[12px] border border-[var(--line)] bg-[var(--panel-raised)] px-4 text-[15px] font-bold text-[var(--ink)] disabled:opacity-50"
      >
        {t('settings.export.action')}
      </button>
      {exportError ? (
        <p className="text-[13px] leading-5 text-[var(--expense)]">
          {exportError}
        </p>
      ) : null}
    </section>
  )
}
