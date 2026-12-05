import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import type { RecurringItem } from '../../../lib/types'
import { PlanMoneySection } from './PlanMoneySection'
import {
  PlanSavedBanner,
  type PlanSavedNotice,
} from './PlanSavedBanner'

type Props = {
  year: number
  month: number
  currency: string
  items: RecurringItem[]
  expenses: RecurringItem[]
  incomes: RecurringItem[]
  savedNotice?: PlanSavedNotice | null
  onClearSavedNotice?: () => void
  onEdit: (item: RecurringItem) => void
  onDelete: (item: RecurringItem) => void
  onToggleActive: (item: RecurringItem) => void
  onOpenAdd: () => void
}

function sortPlanItems(items: RecurringItem[]): RecurringItem[] {
  return [...items].sort((a, b) => {
    if (a.active !== b.active) return a.active ? -1 : 1
    return b.amountCents - a.amountCents
  })
}

export function PlanTab({
  year,
  month,
  currency,
  items,
  expenses,
  incomes,
  savedNotice = null,
  onClearSavedNotice,
  onEdit,
  onDelete,
  onToggleActive,
  onOpenAdd,
}: Props) {
  const { t } = useTranslation()
  const sortedIncomes = useMemo(() => sortPlanItems(incomes), [incomes])
  const sortedExpenses = useMemo(() => sortPlanItems(expenses), [expenses])

  useEffect(() => {
    if (!savedNotice) return
    const timer = window.setTimeout(() => onClearSavedNotice?.(), 3600)
    return () => window.clearTimeout(timer)
  }, [savedNotice, onClearSavedNotice])

  const banner = savedNotice ? (
    <PlanSavedBanner notice={savedNotice} year={year} month={month} />
  ) : null

  if (items.length === 0) {
    return (
      <div className="flex flex-col gap-[14px]">
        {banner}
        <div className="rounded-2xl border border-dashed border-[#dbdfd3] bg-white px-4 py-8 text-center text-[#526054]">
          {t('month.plan.empty')}{' '}
          <button
            type="button"
            onClick={onOpenAdd}
            className="font-semibold text-[#233b2b] underline-offset-2 hover:underline"
          >
            {t('month.plan.emptyCta')}
          </button>
          .
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-[14px]">
      {banner}
      <div className="flex flex-col gap-[14px] lg:flex-row lg:items-start lg:gap-[18px]">
        <PlanMoneySection
          title={t('month.plan.moneyIn')}
          items={sortedIncomes}
          currency={currency}
          year={year}
          month={month}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleActive={onToggleActive}
        />
        <PlanMoneySection
          title={t('month.plan.moneyOut')}
          items={sortedExpenses}
          currency={currency}
          year={year}
          month={month}
          showInactiveNote
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleActive={onToggleActive}
        />
      </div>
    </div>
  )
}
