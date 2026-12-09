import { useTranslation } from 'react-i18next'

const DAY_KEYS = ['m', 't', 'w', 't2', 'f', 's', 's2'] as const

export function LandingWeekPreview() {
  const { t } = useTranslation()
  const todayIndex = 2

  return (
    <div
      className="flex w-full flex-col gap-3 rounded-2xl border-2 border-[var(--brand-accent)] bg-[var(--panel)] p-5 text-[var(--ink)] lg:p-6"
      aria-label={t('landing.pulsePreview.eyebrow')}
    >
      <p className="score text-[52px] tabular-nums text-[var(--ink)] lg:text-[64px]">
        {t('landing.pulsePreview.amount')}
      </p>
      <p className="text-[15px] font-semibold leading-[22px] text-[var(--muted)]">
        {t('landing.pulsePreview.perDay')}
      </p>
      <div className="flex w-full gap-1" aria-hidden>
        {DAY_KEYS.map((key, index) => {
          const active = index === todayIndex
          return (
            <div
              key={key}
              className={`flex min-h-10 flex-1 flex-col items-center justify-center rounded-lg py-1.5 ${
                active
                  ? 'bg-[var(--brand-accent)] text-[var(--ink)]'
                  : 'text-[var(--muted)]'
              }`}
            >
              <span
                className={`text-[11px] leading-4 ${
                  active ? 'font-bold' : 'font-medium'
                }`}
              >
                {t(`landing.pulsePreview.days.${key}`)}
              </span>
            </div>
          )
        })}
      </div>
      <p className="rounded-xl bg-[var(--brand-accent)] px-3 py-2.5 text-[13px] font-semibold leading-[18px] text-[var(--ink)]">
        {t('landing.pulsePreview.dueSoon')}
      </p>
    </div>
  )
}
