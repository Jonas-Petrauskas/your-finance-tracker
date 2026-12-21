import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import iconPlus from '../assets/home/icon-plus.svg'
import type { SidebarNavKey } from '../components/Home/shared/AppSidebar'
import { SignedInShell } from '../components/Home/shared/SignedInShell'
import { BudgetsTab } from '../components/Month/sections/BudgetsTab'
import { GoalsTab } from '../components/Month/sections/GoalsTab'
import { OverviewTab } from '../components/Month/sections/OverviewTab'
import { ScheduledTab } from '../components/Month/sections/ScheduledTab'
import { TransactionsTab } from '../components/Month/sections/TransactionsTab'
import { WealthTab } from '../components/Month/sections/WealthTab'
import { MonthPageHeading } from '../components/Month/shared/MonthPageHeading'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { ItemForm } from '../components/ui/ItemForm'
import { Modal } from '../components/ui/Modal'
import { QueryStatus } from '../components/ui/QueryStatus'
import { TransactionForm } from '../components/ui/TransactionForm'
import { useConfirmDialog } from '../hooks/useConfirmDialog'
import { useMonthWorkspace } from '../hooks/useMonthWorkspace'

export function MonthPage() {
  const { t } = useTranslation()
  const { requestConfirm, confirmProps } = useConfirmDialog()
  const [goalsAddSignal, setGoalsAddSignal] = useState(0)
  const {
    year,
    month,
    valid,
    loading,
    error,
    hasData,
    monthRecord,
    currency,
    items,
    transactions,
    goals,
    tab,
    setTab,
    form,
    actions,
    transactionFormOpen,
    editingTransaction,
    transactionActions,
    netWorthCents,
    submitItem,
    submitTransaction,
    openAddTransaction,
    openEditTransaction,
    closeTransactionForm,
  } = useMonthWorkspace()
  const transactionCloseRef = useRef(closeTransactionForm)

  const label =
    monthRecord?.label ??
    (valid ? `${year}-${month}` : t('month.titleFallback'))
  const activeKey = (tab === 'overview' ||
  tab === 'scheduled' ||
  tab === 'transactions' ||
  tab === 'budgets' ||
  tab === 'wealth' ||
  tab === 'goals'
    ? tab
    : 'overview') as SidebarNavKey

  const headingAction = monthRecord && tab === 'goals'

  return (
    <SignedInShell
      activeKey={activeKey}
      focusLabel={monthRecord?.label ?? null}
      focusYear={valid ? year : null}
      focusMonth={valid ? month : null}
      focusReady={hasData || Boolean(error) || !valid}
      onAdd={monthRecord ? openAddTransaction : undefined}
    >
        <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-[18px] px-5 py-5 lg:max-w-none lg:gap-[22px] lg:px-9 lg:py-7">
          <MonthPageHeading
            title={
              tab === 'scheduled' || tab === 'transactions' || tab === 'budgets'
                ? label
                : t(`month.tabs.${tab}`)
            }
            subtitle={
              tab === 'transactions'
                ? undefined
                : tab === 'goals'
                  ? t('month.goals.pageSubtitle')
                  : tab === 'scheduled'
                    ? t('month.scheduled.weekHint')
                    : tab === 'budgets'
                      ? t('month.budgets.subtitle')
                      : t(`month.${tab}.subtitle`, {
                          defaultValue: t('month.overview.subtitle'),
                        })
            }
            action={
              headingAction ? (
                <button
                  type="button"
                  onClick={() => {
                    if (tab === 'goals') {
                      setGoalsAddSignal((value) => value + 1)
                    }
                  }}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-[7px] rounded-[12px] bg-[var(--brand)] px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-[var(--on-accent)]"
                >
                  <img
                    src={iconPlus}
                    alt=""
                    width={15}
                    height={15}
                    className="size-[15px] brightness-0"
                  />
                  {t('month.goals.addButton')}
                </button>
              ) : null
            }
          />

          <QueryStatus
            loading={loading}
            hasData={hasData}
            error={error}
            actionError={
              form.formOpen || transactionFormOpen
                ? null
                : (actions.formError ?? transactionActions.formError)
            }
            emptyMessage={
              !loading && hasData && !monthRecord ? t('month.notFound') : null
            }
          />

          {monthRecord ? (
            <div className="flex flex-col gap-8">
              {tab === 'overview' ? (
                <OverviewTab
                  year={year}
                  month={month}
                  label={label}
                  summary={monthRecord.summary}
                  currency={currency}
                  netWorthCents={netWorthCents}
                  onOpenWealth={() => setTab('wealth')}
                />
              ) : null}

              {tab === 'scheduled' ? (
                <ScheduledTab
                  key={`${year}-${month}`}
                  year={year}
                  month={month}
                  items={items}
                  currency={currency}
                  onTogglePaid={(item) => void actions.togglePaid(item)}
                  onOpenAdd={() => form.openAdd({ tab: 'scheduled' })}
                  onEdit={form.openEdit}
                  onDelete={(item) => {
                    void (async () => {
                      const ok = await requestConfirm(
                        t('month.confirmDeleteItem', { name: item.name }),
                      )
                      if (ok) await actions.remove(item)
                    })()
                  }}
                  onToggleActive={(item) => void actions.toggleActive(item)}
                />
              ) : null}

              {tab === 'transactions' ? (
                <TransactionsTab
                  key={`${year}-${month}`}
                  year={year}
                  month={month}
                  transactions={transactions}
                  currency={currency}
                  onOpenAdd={openAddTransaction}
                  onEdit={openEditTransaction}
                  onDelete={(transaction) => {
                    void (async () => {
                      const ok = await requestConfirm(
                        t('month.confirmDeleteItem', {
                          name: transaction.name,
                        }),
                      )
                      if (ok) await transactionActions.remove(transaction)
                    })()
                  }}
                />
              ) : null}

              {tab === 'budgets' ? (
                <BudgetsTab
                  monthId={monthRecord.id}
                  year={year}
                  month={month}
                  monthCapCents={monthRecord.monthCapCents}
                  budgets={monthRecord.budgets}
                  items={items}
                  transactions={transactions}
                  expenseCents={monthRecord.summary.expenseCents}
                  currency={currency}
                />
              ) : null}

              {tab === 'wealth' ? (
                <WealthTab
                  summary={monthRecord.summary}
                  currency={currency}
                  monthId={monthRecord.id}
                  bankBalanceCents={monthRecord.bankBalanceCents}
                  savingsCents={monthRecord.savingsCents}
                  year={year}
                  month={month}
                  onOpenGoals={() => setTab('goals')}
                />
              ) : null}

              {tab === 'goals' ? (
                <GoalsTab
                  goals={goals}
                  currency={currency}
                  availableCents={netWorthCents}
                  year={year}
                  month={month}
                  openAddSignal={goalsAddSignal}
                />
              ) : null}
            </div>
          ) : null}
        </main>

      {monthRecord ? (
        <Modal open={form.formOpen} onClose={form.closeForm}>
          <ItemForm
            key={form.editing?.id ?? 'create-scheduled'}
            initial={form.editing}
            year={year}
            month={month}
            monthLabel={label}
            currency={currency}
            submitting={actions.creating || actions.updating}
            submitError={actions.formError}
            onCancel={form.closeForm}
            onSubmit={submitItem}
          />
        </Modal>
      ) : null}

      {monthRecord ? (
        <Modal
          open={transactionFormOpen}
          onClose={() => transactionCloseRef.current()}
        >
          <TransactionForm
            key={editingTransaction?.id ?? 'create-transaction'}
            initial={editingTransaction}
            year={year}
            month={month}
            monthLabel={label}
            currency={currency}
            submitting={
              transactionActions.creating || transactionActions.updating
            }
            submitError={transactionActions.formError}
            onCancel={closeTransactionForm}
            onBindClose={(requestClose) => {
              transactionCloseRef.current = requestClose
            }}
            onSubmit={submitTransaction}
          />
        </Modal>
      ) : null}

      <ConfirmDialog {...confirmProps} />
    </SignedInShell>
  )
}
