import { useTranslation } from 'react-i18next'

type Props = {
  error?: string | null
  submitLabel: string
  submitting?: boolean
  onCancel: () => void
}

/** End of an entry form: the error, then save and cancel. */
export function FormActions({
  error,
  submitLabel,
  submitting,
  onCancel,
}: Props) {
  const { t } = useTranslation()

  return (
    <>
      {error ? <p className="text-sm text-[var(--expense)]">{error}</p> : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center rounded-[10px] bg-[var(--brand)] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[var(--on-accent)] disabled:opacity-50"
      >
        {submitLabel}
      </button>

      <button
        type="button"
        onClick={onCancel}
        className="inline-flex w-full items-center justify-center rounded-[10px] border border-[var(--line)] bg-[var(--panel)] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[var(--ink)]"
      >
        {t('common.cancel')}
      </button>
    </>
  )
}
