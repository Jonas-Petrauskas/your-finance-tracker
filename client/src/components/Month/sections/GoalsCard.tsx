import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import type { Goal } from '../../../lib/types'
import { ActionsMenu } from '../../ui/ActionsMenu'

type Props = {
  goal: Goal
  currency: string
  availableCents: number
  onEdit: (goal: Goal) => void
  onDelete: (goal: Goal) => void
}

export function GoalsCard({
  goal,
  currency,
  availableCents,
  onEdit,
  onDelete,
}: Props) {
  const { t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const pct = Math.min(
    100,
    Math.round((availableCents / Math.max(goal.targetCents, 1)) * 100),
  )
  const covered = availableCents >= goal.targetCents

  return (
    <article
      className={`relative flex min-w-0 flex-1 flex-col gap-[9px] rounded-2xl border border-[#dbdfd3] bg-white p-4 ${
        menuOpen ? 'z-30' : ''
      }`}
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          onClick={() => onEdit(goal)}
          className="min-w-0 flex-1 text-left"
        >
          <p className="text-lg font-bold leading-[25px] text-[#202a20]">
            {goal.name}
          </p>
        </button>
        <ActionsMenu
          label={t('month.goals.itemActions')}
          onOpenChange={setMenuOpen}
          items={[
            {
              id: 'edit',
              label: t('common.edit'),
              onSelect: () => onEdit(goal),
            },
            {
              id: 'delete',
              label: t('common.delete'),
              onSelect: () => onDelete(goal),
              tone: 'danger',
            },
          ]}
        />
      </div>

      <button
        type="button"
        onClick={() => onEdit(goal)}
        className="flex flex-col gap-[9px] text-left"
      >
        <p className="text-[25px] font-bold leading-[35px] tabular-nums text-[#202a20]">
          {formatMoney(goal.targetCents, currency)}
        </p>
        <p className="text-xs leading-[17px] text-[#526054]">
          {t('month.goals.compareHint')}
        </p>
        <div className="h-[7px] w-full overflow-hidden rounded bg-[#f0f2e9]">
          <div
            className="h-full rounded bg-[#233b2b]"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span
          className={`inline-flex w-fit items-center rounded-[7px] px-2 py-1 text-[11px] font-semibold leading-[15px] ${
            covered
              ? 'bg-[#e9f1db] text-[#233b2b]'
              : 'bg-[#f8e8c8] text-[#64461b]'
          }`}
        >
          {covered
            ? t('month.goals.statusCovered')
            : t('month.goals.statusShort', { pct })}
        </span>
      </button>
    </article>
  )
}
