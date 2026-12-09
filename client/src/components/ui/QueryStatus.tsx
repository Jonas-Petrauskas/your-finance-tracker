import { useTranslation } from 'react-i18next'
import { LoadingState } from './LoadingState'

type Props = {
  loading?: boolean
  hasData?: boolean
  error?: boolean
  actionError?: string | null
  emptyMessage?: string | null
}

export function QueryStatus({
  loading,
  hasData,
  error,
  actionError,
  emptyMessage,
}: Props) {
  const { t } = useTranslation()

  return (
    <>
      {loading && !hasData ? <LoadingState /> : null}
      {error ? (
        <p className="rounded-[10px] border border-[var(--expense-border)] bg-[var(--expense-soft)] px-3 py-2 text-[13px] font-semibold text-[var(--expense)]">
          {t('errors.graphqlUnreachable')}
        </p>
      ) : null}
      {actionError ? (
        <p className="rounded-[10px] border border-[var(--expense-border)] bg-[var(--expense-soft)] px-3 py-2 text-[13px] font-semibold text-[var(--expense)]">
          {actionError}
        </p>
      ) : null}
      {emptyMessage ? (
        <p className="rounded-[10px] border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-[13px] text-[var(--muted)]">
          {emptyMessage}
        </p>
      ) : null}
    </>
  )
}
