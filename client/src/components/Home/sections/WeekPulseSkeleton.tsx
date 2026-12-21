import { useTranslation } from 'react-i18next'

export function WeekPulseSkeleton() {
  const { t } = useTranslation()

  return (
    <section
      className="flex w-full flex-col gap-[13px] rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-4 text-left"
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
        <div className="page-loader-bar h-14 w-44 rounded-[12px]" />
        <div className="page-loader-bar h-4 w-36 rounded-full" />
      </div>

      <div className="page-loader-bar h-3.5 w-3/4 max-w-xs rounded-full" />

      <div className="grid grid-cols-2 gap-3">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="page-loader-bar h-[132px] min-w-0 rounded-[18px]"
          />
        ))}
      </div>
    </section>
  )
}
