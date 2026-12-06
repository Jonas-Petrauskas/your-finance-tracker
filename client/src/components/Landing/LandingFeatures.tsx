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
    <section className="flex w-full flex-col gap-2.5">
      <p className="text-[10px] font-bold tracking-[1.2px] text-[#526054]">
        {t('landing.featuresEyebrow')}
      </p>
      <h2 className="display text-[27px] font-bold leading-[39px] text-[#202a20] lg:text-[34px] lg:leading-[37px] lg:tracking-[-1.5px]">
        {t('landing.featuresTitle')}
      </h2>
      <ul className="mt-1 flex flex-col gap-[11px] lg:flex-row">
        {FEATURES.map(({ key, icon }) => (
          <li
            key={key}
            className="flex min-w-0 flex-1 flex-col gap-[7px] rounded-[16px] border border-[#dbdfd3] bg-white p-[15px]"
          >
            <img src={icon} alt="" width={20} height={20} className="shrink-0" />
            <h3 className="text-[17px] font-bold leading-6 text-[#202a20]">
              {t(`landing.features.${key}.title`)}
            </h3>
            <p className="text-[13px] leading-[19px] text-[#526054]">
              {t(`landing.features.${key}.description`)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
