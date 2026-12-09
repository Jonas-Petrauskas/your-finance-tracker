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
      className={`flex w-full flex-col gap-4 rounded-2xl border-2 border-[var(--brand-accent)] bg-[var(--panel)] text-left ${
        showActions ? 'p-5' : 'min-h-[297px] p-6'
      } ${tall ? 'min-h-[297px]' : ''}`}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={t('home.pulse.loading')}
    >
      <div className="flex flex-col gap-2">
        <div className="page-loader-bar h-2.5 w-24 rounded-full" />
        <div
          className={`page-loader-bar rounded-[12px] ${
            showActions ? 'h-12 w-40' : 'h-14 w-48'
          }`}
        />
        <div className="page-loader-bar h-4 w-36 rounded-full" />
      </div>

      <div className="page-loader-bar h-3.5 w-3/4 max-w-xs rounded-full" />

      <div className="flex gap-1">
        {Array.from({ length: 7 }, (_, index) => (
          <div
            key={index}
            className="page-loader-bar h-10 min-w-0 flex-1 rounded-lg"
          />
        ))}
      </div>

      {showActions ? (
        <>
          <div className="page-loader-bar h-11 w-full rounded-xl" />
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
      className="flex min-h-[297px] w-full flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 text-left"
      role="status"
      aria-busy="true"
      aria-label={t('home.attention.loading')}
    >
      <div className="page-loader-bar h-7 w-44 rounded-[10px]" />
      <div className="flex flex-col gap-4">
        <div className="page-loader-bar h-12 w-full rounded-[10px]" />
        <div className="page-loader-bar h-12 w-full rounded-[10px]" />
        <div className="page-loader-bar h-12 w-full rounded-[10px]" />
      </div>
      <div className="mt-auto page-loader-bar h-11 w-36 rounded-xl" />
    </section>
  )
}
