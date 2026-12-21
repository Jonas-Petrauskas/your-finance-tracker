import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useBudgetMutations } from '../../../hooks/useBudgetMutations'
import { useConfirmDialog } from '../../../hooks/useConfirmDialog'
import { spentForCategory, splitCategoryCaps } from '../../../lib/budgetProgress'
import {
  categoriesForBudget,
  categoryLabel,
  type CategoryBudget,
  type RecurringItem,
  type Transaction,
} from '../../../lib/types'
import { BudgetForm, type BudgetFormValue } from '../../ui/BudgetForm'
import { ConfirmDialog } from '../../ui/ConfirmDialog'
import { Modal } from '../../ui/Modal'
import { BudgetCapHero } from './BudgetCapHero'
import { BudgetCategoryCard } from './BudgetCategoryCard'
import { BudgetCategoryRows } from './BudgetCategoryRows'

type Editing =
  | { kind: 'month'; amountCents: number }
  | { kind: 'category'; id: string; category: CategoryBudget['category']; amountCents: number }

type Props = {
  monthId: string
  year: number
  month: number
  monthCapCents: number | null
  budgets: CategoryBudget[]
  items: RecurringItem[]
  transactions: Transaction[]
  expenseCents: number
  currency: string
}

export function BudgetsTab({
  monthId,
  year,
  month,
  monthCapCents,
  budgets,
  items,
  transactions,
  expenseCents,
  currency,
}: Props) {
  const { t } = useTranslation()
  const { requestConfirm, confirmProps } = useConfirmDialog()
  const mutations = useBudgetMutations(year, month)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Editing | null>(null)

  const ordered = useMemo(
    () =>
      [...budgets].sort((a, b) =>
        categoryLabel(a.category).localeCompare(categoryLabel(b.category)),
      ),
    [budgets],
  )
  const { featured, later } = splitCategoryCaps(ordered)
  const usedCategories = budgets.map((budget) => budget.category)
  const empty = monthCapCents == null && budgets.length === 0
  const canAdd =
    monthCapCents == null || usedCategories.length < categoriesForBudget().length

  const formOpen = showForm || editing != null

  function closeForm() {
    setEditing(null)
    setShowForm(false)
  }

  function openAdd() {
    setEditing(null)
    setShowForm(true)
  }

  async function handleSubmit(value: BudgetFormValue) {
    const saved =
      value.kind === 'month'
        ? await mutations.saveMonthCap(monthId, value.amountCents)
        : await mutations.saveCategoryCap(
            monthId,
            value.category,
            value.amountCents,
          )
    if (saved) closeForm()
    return saved
  }

  const addButton = (
    <button
      type="button"
      onClick={openAdd}
      disabled={!canAdd}
      className="inline-flex min-h-12 w-full items-center justify-center rounded-[12px] bg-[var(--brand)] px-4 text-[15px] font-bold text-[var(--on-accent)] disabled:opacity-50"
    >
      {t('month.budgets.addButton')}
    </button>
  )

  return (
    <div className="flex flex-col gap-3 pb-2">
      {empty ? (
        <p className="rounded-[18px] border border-[var(--line)] bg-[var(--panel)] p-5 text-[15px] leading-6 text-[var(--muted)]">
          {t('month.budgets.empty')}
        </p>
      ) : null}

      {monthCapCents != null ? (
        <BudgetCapHero
          spentCents={expenseCents}
          capCents={monthCapCents}
          currency={currency}
          onEdit={() =>
            setEditing({ kind: 'month', amountCents: monthCapCents })
          }
          onDelete={() => {
            void (async () => {
              const ok = await requestConfirm(t('month.budgets.confirmDeleteMonth'))
              if (ok) await mutations.saveMonthCap(monthId, null)
            })()
          }}
        />
      ) : null}

      {featured.length > 0 ? (
        <div className="grid gap-3 lg:grid-cols-3">
          {featured.map((budget) => (
            <BudgetCategoryCard
              key={budget.id}
              budget={budget}
              spentCents={spentForCategory(items, transactions, budget.category)}
              currency={currency}
              onEdit={() =>
                setEditing({
                  kind: 'category',
                  id: budget.id,
                  category: budget.category,
                  amountCents: budget.amountCents,
                })
              }
              onDelete={() => {
                void (async () => {
                  const ok = await requestConfirm(
                    t('month.budgets.confirmDelete', {
                      name: categoryLabel(budget.category),
                    }),
                  )
                  if (ok) await mutations.removeCategoryCap(budget.id)
                })()
              }}
            />
          ))}
        </div>
      ) : null}

      {later.length > 0 ? (
        <BudgetCategoryRows
          rows={later.map((budget) => ({
            budget,
            spentCents: spentForCategory(items, transactions, budget.category),
          }))}
          currency={currency}
          onEdit={(budget) =>
            setEditing({
              kind: 'category',
              id: budget.id,
              category: budget.category,
              amountCents: budget.amountCents,
            })
          }
          onDelete={(budget) => {
            void (async () => {
              const ok = await requestConfirm(
                t('month.budgets.confirmDelete', {
                  name: categoryLabel(budget.category),
                }),
              )
              if (ok) await mutations.removeCategoryCap(budget.id)
            })()
          }}
        />
      ) : null}

      {!canAdd ? (
        <p className="text-[13px] leading-5 text-[var(--muted)]">
          {t('month.budgets.allCapsSet')}
        </p>
      ) : null}

      {mutations.formError && !formOpen ? (
        <p className="text-sm text-[var(--expense)]">{mutations.formError}</p>
      ) : null}

      <div className="sticky bottom-[calc(80px+env(safe-area-inset-bottom,0px))] z-30 bg-[var(--paper)] py-2 md:static md:bg-transparent md:py-0">
        {addButton}
      </div>

      <Modal open={formOpen} onClose={closeForm}>
        <BudgetForm
          key={
            editing?.kind === 'category'
              ? editing.id
              : editing?.kind === 'month'
                ? 'month'
                : 'create'
          }
          currency={currency}
          monthCapCents={monthCapCents}
          usedCategories={usedCategories}
          editing={
            editing?.kind === 'month'
              ? { kind: 'month', amountCents: editing.amountCents }
              : editing?.kind === 'category'
                ? {
                    kind: 'category',
                    category: editing.category,
                    amountCents: editing.amountCents,
                  }
                : null
          }
          submitting={mutations.saving}
          formError={mutations.formError}
          onCancel={closeForm}
          onSubmit={handleSubmit}
        />
      </Modal>

      <ConfirmDialog {...confirmProps} />
    </div>
  )
}
