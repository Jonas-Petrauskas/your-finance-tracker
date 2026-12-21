import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAccountFiles } from '../../hooks/useAccountFiles'
import { graphqlErrorMessage } from '../../lib/format'
import {
  IMPORT_COLUMNS,
  IMPORT_EXAMPLE_ROW,
  previewImportRows,
  readImportTable,
  type ImportPreviewRow,
} from '../../lib/importFile'
import { notifySuccess } from '../../lib/notify'
import type { MonthListItem } from '../../lib/types'
import { ImportPreview } from './ImportPreview'

type Props = {
  months: MonthListItem[]
  year?: number
  month?: number
}

export function AccountFilesSetting({ months, year, month }: Props) {
  const { t } = useTranslation()
  const { downloadCsv, importSelected, exporting, importing } = useAccountFiles(
    year,
    month,
  )
  const [fileName, setFileName] = useState<string | null>(null)
  const [missingColumns, setMissingColumns] = useState<string[]>([])
  const [rows, setRows] = useState<ImportPreviewRow[]>([])
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [fileError, setFileError] = useState<string | null>(null)
  const [exportError, setExportError] = useState<string | null>(null)

  const selectedInputs = useMemo(
    () =>
      rows
        .filter((row) => row.input && selected.has(row.rowNumber))
        .map((row) => row.input!),
    [rows, selected],
  )

  async function onFile(file: File | undefined) {
    if (!file) return
    setFileError(null)
    setFileName(file.name)
    try {
      const table = await readImportTable(file)
      const preview = previewImportRows(table, months)
      setMissingColumns(preview.missingColumns)
      setRows(preview.rows)
      setSelected(
        new Set(
          preview.rows
            .filter((row) => row.input)
            .map((row) => row.rowNumber),
        ),
      )
    } catch (error) {
      setMissingColumns([])
      setRows([])
      setSelected(new Set())
      setFileError(
        error instanceof Error ? error.message : t('settings.import.readError'),
      )
    }
  }

  function toggle(rowNumber: number) {
    setSelected((current) => {
      const next = new Set(current)
      if (next.has(rowNumber)) next.delete(rowNumber)
      else next.add(rowNumber)
      return next
    })
  }

  async function onImport() {
    setFileError(null)
    try {
      const count = await importSelected(selectedInputs)
      notifySuccess({
        title: t('settings.import.done', { count }),
        hint: t('settings.import.doneHint'),
      })
    } catch (error) {
      setFileError(graphqlErrorMessage(error, t('settings.import.saveError')))
    }
  }

  async function onExport() {
    setExportError(null)
    try {
      await downloadCsv()
    } catch (error) {
      setExportError(graphqlErrorMessage(error, t('settings.export.saveError')))
    }
  }

  const failedCount = rows.filter((row) => row.error).length

  return (
    <>
      <section className="flex flex-col gap-3 rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-5">
        <h2 className="text-[16px] font-bold text-[var(--ink)]">
          {t('settings.import.title')}
        </h2>
        <p className="text-[13px] leading-5 text-[var(--muted)]">
          {t('settings.import.hint')}
        </p>
        <p className="text-[13px] leading-5 text-[var(--muted)]">
          {t('settings.import.columns', {
            required: IMPORT_COLUMNS.join(', '),
          })}
        </p>
        <p className="text-[13px] leading-5 text-[var(--ink)]">
          {t('settings.import.example', {
            row: IMPORT_EXAMPLE_ROW.join(', '),
          })}
        </p>
        <label className="inline-flex min-h-11 w-fit cursor-pointer items-center rounded-[12px] border border-[var(--line)] bg-[var(--panel-raised)] px-4 text-[14px] font-semibold text-[var(--ink)]">
          {t('settings.import.choose')}
          <input
            type="file"
            accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            className="sr-only"
            onChange={(event) => {
              void onFile(event.target.files?.[0])
              event.target.value = ''
            }}
          />
        </label>
        {fileName ? (
          <p className="text-[13px] leading-5 text-[var(--muted)]">
            {t('settings.import.fileKept', { name: fileName })}
          </p>
        ) : null}
        {missingColumns.length > 0 ? (
          <p className="text-[13px] leading-5 text-[var(--expense)]">
            {t('settings.import.missingColumns', {
              columns: missingColumns.join(', '),
            })}
          </p>
        ) : null}
        {rows.length > 0 ? (
          <>
            {failedCount > 0 ? (
              <p className="text-[13px] leading-5 text-[var(--muted)]">
                {t('settings.import.skipHint')}
              </p>
            ) : null}
            <ImportPreview
              rows={rows}
              selected={selected}
              onToggle={toggle}
            />
            <button
              type="button"
              disabled={importing || selectedInputs.length === 0}
              onClick={() => void onImport()}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-[12px] bg-[var(--brand)] px-4 text-[15px] font-bold text-[var(--on-accent)] disabled:opacity-50"
            >
              {t('settings.import.action', { count: selectedInputs.length })}
            </button>
          </>
        ) : null}
        {fileError ? (
          <p className="text-[13px] leading-5 text-[var(--expense)]">{fileError}</p>
        ) : null}
      </section>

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
    </>
  )
}
