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
        <p className="rounded-[10px] border border-[#e9d5d0] bg-[#fdf5f3] px-3 py-2 text-[13px] font-semibold text-[#923b33]">
          {t('errors.graphqlUnreachable')}
        </p>
      ) : null}
      {actionError ? (
        <p className="rounded-[10px] border border-[#e9d5d0] bg-[#fdf5f3] px-3 py-2 text-[13px] font-semibold text-[#923b33]">
          {actionError}
        </p>
      ) : null}
      {emptyMessage ? (
        <p className="rounded-[10px] border border-[#dbdfd3] bg-white px-3 py-2 text-[13px] text-[#526054]">
          {emptyMessage}
        </p>
      ) : null}
    </>
  )
}
