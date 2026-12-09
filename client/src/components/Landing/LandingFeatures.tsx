import { useTranslation } from 'react-i18next'
import iconWave from '../../assets/landing/icon-wave.svg'
import iconCalendar from '../../assets/landing/icon-calendar.svg'
import iconGoal from '../../assets/landing/icon-goal.svg'

const FEATURES = [
  { key: 'pulse' as const, icon: iconWave },
  { key: 'bills' as const, icon: iconCalendar },
  { key: 'goal' as const, icon: iconGoal },
]

export function LandingFeatures() {
  const { t } = useTranslation()

  return (
    <section className="flex w-full flex-col gap-4">
      <h2 className="display text-[27px] font-bold leading-[34px] text-[var(--ink)] lg:text-[34px] lg:leading-[38px] lg:tracking-[-0.03em]">
        {t('landing.featuresTitle')}
      </h2>
      <ul className="flex flex-col divide-y divide-[var(--line)] border-y border-[var(--line)] lg:flex-row lg:divide-x lg:divide-y-0 lg:border-x lg:border-y-0">
        {FEATURES.map(({ key, icon }) => (
          <li
            key={key}
            className="flex min-w-0 flex-1 flex-col gap-2 py-4 lg:px-5 lg:py-0 first:lg:pl-0 last:lg:pr-0"
          >
            <img src={icon} alt="" width={20} height={20} className="shrink-0" />
            <h3 className="text-[17px] font-semibold leading-6 text-[var(--ink)]">
              {t(`landing.features.${key}.title`)}
            </h3>
            <p className="text-[13px] leading-[19px] text-[var(--muted)]">
              {t(`landing.features.${key}.description`)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
