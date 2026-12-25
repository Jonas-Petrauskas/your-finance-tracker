import { useTranslation } from 'react-i18next'

export function WeekPulseSkeleton() {
  const { t } = useTranslation()

  return (
    <div
      className="home-main"
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={t('home.pulse.loading')}
    >
      <div className="week-check">
        <div className="week-stream">
          <div className="week-stream-answer">
            <div className="page-loader-bar h-[50px] w-[264px] rounded-[12px]" />
            <div className="page-loader-bar mt-2 h-4 w-32 rounded-full" />
            <div className="page-loader-bar mt-[14px] h-7 rounded-[8px] md:mt-5 md:h-[34px]" />
            <div className="page-loader-bar mt-[27px] h-[50px] w-48 rounded-[12px] md:mt-[57px]" />
          </div>
          <div className="week-stream-side">
            <div className="week-stream-flow" />
            <div className="week-stream-facts mx-0!">
              <div className="page-loader-bar h-12 w-24 rounded-[12px]" />
              <div className="page-loader-bar h-12 w-24 rounded-[12px]" />
            </div>
          </div>
        </div>
      </div>
      <div className="home-tiles">
        <div className="page-loader-bar home-tile" />
        <div className="page-loader-bar home-tile" />
      </div>
    </div>
  )
}
