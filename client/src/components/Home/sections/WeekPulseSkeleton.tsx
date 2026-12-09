import { useTranslation } from 'react-i18next'

type Props = {
  /** Match desktop pulse card sizing (pairs with AttentionPanel skeleton). */
  tall?: boolean
  showActions?: boolean
}

export function WeekPulseSkeleton({
  tall = false,
  showActions = true,
}: Props) {
  const { t } = useTranslation()

  return (
    <section
      className={`flex w-full flex-col gap-3 rounded-[18px] border-[3px] border-[var(--rim)] bg-[linear-gradient(160deg,var(--glass-hi)_0%,var(--glass)_45%,#e8c9a0_100%)] text-left ${
        showActions ? 'p-4' : 'min-h-[297px] p-6'
      } ${tall ? 'min-h-[297px]' : ''}`}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={t('home.pulse.loading')}
    >
      <div className="flex items-center gap-2">
        <div className="page-loader-bar h-2.5 w-20 rounded-full" />
        <div className="ml-auto page-loader-bar h-2.5 w-14 rounded-full" />
      </div>

      <div className="flex flex-col gap-2">
        <div
          className={`page-loader-bar rounded-[12px] ${
            showActions ? 'h-14 w-44' : 'h-16 w-52'
          }`}
        />
        <div className="page-loader-bar h-4 w-36 rounded-full" />
      </div>

      <div className="page-loader-bar h-3.5 w-3/4 max-w-xs rounded-full" />

      <div className="flex gap-1.5">
        {Array.from({ length: 7 }, (_, index) => (
          <div
            key={index}
            className="page-loader-bar h-3 min-w-0 flex-1 rounded-full"
          />
        ))}
      </div>

      {showActions ? (
        <>
          <div className="page-loader-bar h-14 w-full rounded-[12px]" />
          <div className="page-loader-bar h-3.5 w-40 rounded-full" />
        </>
      ) : null}
    </section>
  )
}

export function AttentionPanelSkeleton() {
  const { t } = useTranslation()

  return (
    <section
      className="flex min-h-[297px] w-full flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-[21px] text-left"
      role="status"
      aria-busy="true"
      aria-label={t('home.attention.loading')}
    >
      <div className="page-loader-bar h-2.5 w-28 rounded-full" />
      <div className="page-loader-bar h-8 w-48 rounded-[10px]" />
      <div className="flex flex-col gap-4">
        <div className="page-loader-bar h-12 w-full rounded-[10px]" />
        <div className="page-loader-bar h-12 w-full rounded-[10px]" />
        <div className="page-loader-bar h-12 w-full rounded-[10px]" />
      </div>
      <div className="mt-auto page-loader-bar h-14 w-40 rounded-[12px]" />
    </section>
  )
}
