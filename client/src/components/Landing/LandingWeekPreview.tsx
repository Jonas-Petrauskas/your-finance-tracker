import { useTranslation } from 'react-i18next'
import calendarSm from '../../assets/landing/icon-calendar-sm.svg'

const DAY_KEYS = ['m', 't', 'w', 't2', 'f', 's', 's2'] as const

export function LandingWeekPreview() {
  const { t } = useTranslation()
  // Figma highlights Wednesday (index 2) as the “today” example.
  const todayIndex = 2

  return (
    <div className="flex w-full flex-col gap-[13px] rounded-[16px] bg-[#ddf29b] p-4 lg:p-[25px]">
      <p className="text-[10px] font-bold tracking-[1.2px] text-[#233b2b]">
        {t('landing.pulsePreview.eyebrow')}
      </p>
      <p className="text-[45px] font-bold leading-[49px] tracking-[-1.98px] text-[#233b2b] lg:text-[61px] lg:leading-[66px] lg:tracking-[-2.68px]">
        {t('landing.pulsePreview.amount')}
      </p>
      <p className="text-base font-semibold leading-[23px] text-[#233b2b]">
        {t('landing.pulsePreview.perDay')}
      </p>
      <div className="flex w-full gap-[5px]">
        {DAY_KEYS.map((key, index) => {
          const active = index === todayIndex
          return (
            <div
              key={key}
              className={`flex flex-1 flex-col items-center rounded-[6px] py-1.5 ${
                active ? 'bg-[#233b2b]' : 'bg-[#c8de84]'
              }`}
            >
              <span
                className={`text-[11px] font-bold leading-4 ${
                  active ? 'text-white' : 'text-[#233b2b]'
                }`}
              >
                {t(`landing.pulsePreview.days.${key}`)}
              </span>
            </div>
          )
        })}
      </div>
      <div className="flex w-full items-center gap-[7px] rounded-lg bg-white px-2.5 py-2.5">
        <img
          src={calendarSm}
          alt=""
          width={15}
          height={15}
          className="shrink-0"
        />
        <p className="flex-1 text-xs font-semibold leading-[17px] text-[#233b2b]">
          {t('landing.pulsePreview.dueSoon')}
        </p>
      </div>
    </div>
  )
}
