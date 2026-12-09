import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useConfirmDialog } from '../../../hooks/useConfirmDialog'
import { useGoalsMutations } from '../../../hooks/useGoalsMutations'
import type { Goal, GoalInput } from '../../../lib/types'
import { GoalForm } from '../../Goals/GoalForm'
import { ConfirmDialog } from '../../ui/ConfirmDialog'
import { Modal } from '../../ui/Modal'
import { GoalsAvailableCash } from './GoalsAvailableCash'
import { GoalsCard } from './GoalsCard'

type Props = {
  goals: Goal[]
  currency: string
  availableCents: number
  year: number
  month: number
  /** Increment from MonthPage heading to open the add form. */
  openAddSignal?: number
}

export function GoalsTab({
  goals,
  currency,
  availableCents,
  year,
  month,
  openAddSignal = 0,
}: Props) {
  const { t } = useTranslation()
  const { requestConfirm, confirmProps } = useConfirmDialog()
  const mutations = useGoalsMutations(year, month)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Goal | null>(null)
  const lastOpenAddSignalRef = useRef(openAddSignal)

  const formOpen = showForm || editing != null

  function openAdd() {
    setEditing(null)
    setShowForm(true)
  }

  function openEdit(goal: Goal) {
    setEditing(goal)
    setShowForm(true)
  }

  function closeForm() {
    setEditing(null)
    setShowForm(false)
  }

  useEffect(() => {
    if (openAddSignal <= lastOpenAddSignalRef.current) return
    lastOpenAddSignalRef.current = openAddSignal
    openAdd()
  }, [openAddSignal])

  async function handleSubmit(input: GoalInput) {
    if (editing) await mutations.update(editing.id, input)
    else await mutations.create(input)
    closeForm()
  }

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
            onClick={openAdd}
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
              onEdit={openEdit}
              onDelete={(item) => {
                void (async () => {
                  const ok = await requestConfirm(
                    t('month.goals.confirmDelete', { name: item.name }),
                  )
                  if (ok) await mutations.remove(item.id)
                })()
              }}
            />
          ))}
        </div>
      )}

      <Modal open={formOpen} onClose={closeForm}>
        <GoalForm
          key={editing?.id ?? 'create'}
          initial={editing}
          currency={currency}
          submitting={mutations.creating || mutations.updating}
          onCancel={closeForm}
          onSubmit={handleSubmit}
        />
      </Modal>

      <ConfirmDialog {...confirmProps} />
    </div>
  )
}
