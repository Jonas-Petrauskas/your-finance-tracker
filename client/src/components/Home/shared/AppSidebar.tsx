import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import navBills from '../../../assets/home/nav-bills.svg'
import navGoals from '../../../assets/home/nav-goals.svg'
import navHome from '../../../assets/home/nav-home.svg'
import navOverview from '../../../assets/home/nav-overview.svg'
import navPlan from '../../../assets/home/nav-plan.svg'
import navWealth from '../../../assets/home/nav-wealth.svg'
import { monthTabPath } from '../../../lib/homePulse'
import { BrandMark } from './BrandMark'

export type SidebarNavKey =
  | 'months'
  | 'overview'
  | 'scheduled'
  | 'transactions'
  | 'wealth'
  | 'goals'

type Props = {
  focusLabel: string | null
  focusYear: number | null
  focusMonth: number | null
  activeKey?: SidebarNavKey
  footerNote?: string
}

function sidebarItems(
  focusYear: number | null,
  focusMonth: number | null,
): Array<{ key: SidebarNavKey; icon: string; to: string | null }> {
  const hasFocus = focusYear != null && focusMonth != null
  return [
    { key: 'months', icon: navHome, to: '/months' },
    {
      key: 'overview',
      icon: navOverview,
      to: hasFocus ? monthTabPath(focusYear, focusMonth, 'overview') : null,
    },
    {
      key: 'scheduled',
      icon: navBills,
      to: hasFocus ? monthTabPath(focusYear, focusMonth, 'scheduled') : null,
    },
    {
      key: 'transactions',
      icon: navPlan,
      to: hasFocus ? monthTabPath(focusYear, focusMonth, 'transactions') : null,
    },
    {
      key: 'wealth',
      icon: navWealth,
      to: hasFocus ? monthTabPath(focusYear, focusMonth, 'wealth') : null,
    },
    {
      key: 'goals',
      icon: navGoals,
      to: hasFocus ? monthTabPath(focusYear, focusMonth, 'goals') : null,
    },
  ]
}

export function AppSidebar({
  focusLabel,
  focusYear,
  focusMonth,
  activeKey = 'months',
  footerNote,
}: Props) {
  const { t } = useTranslation()
  const items = sidebarItems(focusYear, focusMonth)
  const note = footerNote ?? t('home.sidebar.personalBudget')

  return (
    <aside className="hidden w-[218px] shrink-0 flex-col gap-[18px] self-stretch bg-[#f0f1e7] px-[22px] py-7 lg:flex">
      <BrandMark />

      <div className="h-px w-full bg-[#dbdfd3]" />

      <p className="text-[10px] font-bold tracking-[1.2px] text-[#526054]">
        {t('home.sidebar.workspace')}
      </p>

      <nav className="flex flex-col gap-0.5" aria-label={t('home.sidebar.navAria')}>
        {items.map((item) => {
          const label = t(`home.sidebar.${item.key}`)
          const active = item.key === activeKey
          const className = `flex w-full items-center gap-2.5 rounded-[9px] p-[11px] text-left text-[14px] leading-[19px] ${
            active
              ? 'bg-[#ddf29b] font-bold text-[#202a20]'
              : 'font-medium text-[#202a20]'
          } ${item.to == null ? 'cursor-not-allowed opacity-40' : ''}`

          const icon = (
            <img
              src={item.icon}
              alt=""
              width={17}
              height={17}
              className="size-[17px] shrink-0"
            />
          )

          if (item.to == null) {
            return (
              <span key={item.key} className={className} aria-disabled>
                {icon}
                {label}
              </span>
            )
          }

          return (
            <Link key={item.key} to={item.to} className={className}>
              {icon}
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="h-px w-full bg-[#dbdfd3]" />

      <div className="flex flex-col gap-1">
        <p className="text-[10px] font-bold uppercase text-[#526054]">
          {focusLabel ?? t('home.sidebar.noMonth')}
        </p>
        <p className="whitespace-pre-line text-[13px] font-medium leading-[18px] text-[#526054]">
          {note}
        </p>
      </div>
    </aside>
  )
}
