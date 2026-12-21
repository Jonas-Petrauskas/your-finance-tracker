import { useTranslation } from 'react-i18next'
import { LoadingState } from './LoadingState'

type Props = {
  loading?: boolean
  hasData?: boolean
  error?: boolean
  actionError?: string | null
  emptyMessage?: string | null
  onRetry?: () => void
}

export function QueryStatus({
  loading,
  hasData,
  error,
  actionError,
  emptyMessage,
  onRetry,
}: Props) {
  const { t } = useTranslation()

  return (
    <>
      {loading && !hasData ? <LoadingState /> : null}
      {error ? (
        <div className="flex flex-col gap-2 rounded-[10px] border border-[var(--expense-border)] bg-[var(--expense-soft)] px-3 py-2">
          <p className="text-[13px] font-semibold text-[var(--expense)]">
            {t('errors.graphqlUnreachable')}
          </p>
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-11 w-fit items-center justify-center rounded-[12px] border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-[13px] font-bold text-[var(--ink)]"
            >
              {t('common.retry')}
            </button>
          ) : null}
        </div>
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
