import { useTranslation } from 'react-i18next'
import type { Goal } from '../../../lib/types'
import { GoalsAvailableCash } from './GoalsAvailableCash'
import { GoalsCard } from './GoalsCard'

type Props = {
  goals: Goal[]
  currency: string
  availableCents: number
  onAdd: () => void
  onEdit: (goal: Goal) => void
  onDelete: (goal: Goal) => void
}

export function GoalsTab({
  goals,
  currency,
  availableCents,
  onAdd,
  onEdit,
  onDelete,
}: Props) {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-[14px]">
      <GoalsAvailableCash
        availableCents={availableCents}
        currency={currency}
      />

      {goals.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--panel)] px-4 py-8 text-center text-[var(--muted)]">
          {t('month.goals.empty')}{' '}
          <button
            type="button"
            onClick={onAdd}
            className="font-semibold text-[var(--brand)] underline-offset-2 hover:underline"
          >
            {t('month.goals.emptyCta')}
          </button>
          .
        </div>
      ) : (
        <div className="grid gap-[14px] lg:grid-cols-2 lg:gap-[18px]">
          {goals.map((goal) => (
            <GoalsCard
              key={goal.id}
              goal={goal}
              currency={currency}
              availableCents={availableCents}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}
