import { useTranslation } from 'react-i18next'
import { AddNextMonthButton } from './AddNextMonthButton'

type Props = {
  creating: boolean
  onAddNextMonth: () => void
}

export function HomePageHeading({ creating, onAddNextMonth }: Props) {
  const { t } = useTranslation()

  return (
    <section className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
        <p className="text-[10px] font-bold tracking-[1.2px] text-[var(--muted)]">
          {t('home.eyebrow')}
        </p>
        <h1 className="display text-[37px] font-bold leading-[41px] tracking-[-1.4px] text-[var(--ink)] lg:text-[48px] lg:leading-[53px] lg:tracking-[-1.8px]">
          {t('home.title')}
        </h1>
        <p className="text-[13px] leading-[18px] text-[var(--muted)] lg:text-[15px] lg:leading-[21px]">
          {t('home.subtitle')}
        </p>
      </div>
      <AddNextMonthButton
        creating={creating}
        onClick={onAddNextMonth}
      />
    </section>
  )
}
