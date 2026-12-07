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
      className={`flex w-full flex-col gap-[13px] rounded-[18px] bg-[#233b2b] text-left ${
        showActions ? 'p-4' : 'min-h-[297px] p-6'
      } ${tall ? 'min-h-[297px]' : ''}`}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={t('home.pulse.loading')}
    >
      <div className="flex items-center gap-2">
        <div className="page-loader-bar-on-dark h-2.5 w-20 rounded-full" />
        <div className="ml-auto page-loader-bar-on-dark h-2.5 w-14 rounded-full" />
      </div>

      <div className="flex flex-col gap-2">
        <div
          className={`page-loader-bar-on-dark rounded-[12px] ${
            showActions ? 'h-14 w-44' : 'h-16 w-52'
          }`}
        />
        <div className="page-loader-bar-on-dark h-4 w-36 rounded-full" />
      </div>

      <div className="page-loader-bar-on-dark h-3.5 w-3/4 max-w-xs rounded-full" />

      <div className="flex gap-[5px]">
        {Array.from({ length: 7 }, (_, index) => (
          <div
            key={index}
            className="page-loader-bar-on-dark h-12 min-w-0 flex-1 rounded-[7px]"
          />
        ))}
      </div>

      {showActions ? (
        <>
          <div className="h-px w-full bg-[#526853]" />
          <div className="page-loader-bar-on-dark h-3.5 w-40 rounded-full" />
          <div className="page-loader-bar-on-dark h-11 w-full rounded-[10px]" />
        </>
      ) : null}
    </section>
  )
}

export function AttentionPanelSkeleton() {
  const { t } = useTranslation()

  return (
    <section
      className="flex min-h-[297px] w-full flex-col gap-[17px] rounded-2xl border border-[#dbdfd3] bg-white p-[21px] text-left"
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
      <div className="mt-auto page-loader-bar h-11 w-full rounded-[10px]" />
    </section>
  )
}
