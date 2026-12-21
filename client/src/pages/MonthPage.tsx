import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import iconPlus from '../assets/home/icon-plus.svg'
import { AppSidebar } from '../components/Home/shared/AppSidebar'
import type { SidebarNavKey } from '../components/Home/shared/AppSidebar'
import { GoalsTab } from '../components/Month/sections/GoalsTab'
import { OverviewTab } from '../components/Month/sections/OverviewTab'
import { ScheduledTab } from '../components/Month/sections/ScheduledTab'
import { TransactionsTab } from '../components/Month/sections/TransactionsTab'
import { WealthTab } from '../components/Month/sections/WealthTab'
import { MonthDesktopToolbar } from '../components/Month/shared/MonthDesktopToolbar'
import { MonthMobileHeader } from '../components/Month/shared/MonthMobileHeader'
import { MonthPageHeading } from '../components/Month/shared/MonthPageHeading'
import { MonthTabNav } from '../components/Month/shared/MonthTabNav'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { ItemForm } from '../components/ui/ItemForm'
import { LogSpendForm } from '../components/ui/LogSpendForm'
import { Modal } from '../components/ui/Modal'
import { QueryStatus } from '../components/ui/QueryStatus'
import { TransactionForm } from '../components/ui/TransactionForm'
import { useConfirmDialog } from '../hooks/useConfirmDialog'
import { useMonthWorkspace } from '../hooks/useMonthWorkspace'
import { notifySuccess } from '../lib/notify'
import type { TransactionInput } from '../lib/types'

export function MonthPage() {
  const { t, i18n } = useTranslation()
  const { requestConfirm, confirmProps } = useConfirmDialog()
  const [goalsAddSignal, setGoalsAddSignal] = useState(0)
  const [logSpendOpen, setLogSpendOpen] = useState(false)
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

  const label =
    monthRecord?.label ??
    (valid ? `${year}-${month}` : t('month.titleFallback'))
  const activeKey = (tab === 'overview' ||
  tab === 'scheduled' ||
  tab === 'transactions' ||
  tab === 'wealth' ||
  tab === 'goals'
    ? tab
    : 'overview') as SidebarNavKey

  const headingAction =
    monthRecord &&
    (tab === 'scheduled' || tab === 'transactions' || tab === 'goals')

  return (
    <div className="flex min-h-svh w-full bg-[#f7f6ef] text-[#202a20]">
      <AppSidebar
        activeKey={activeKey}
        focusLabel={monthRecord?.label ?? null}
        focusYear={valid ? year : null}
        focusMonth={valid ? month : null}
        footerNote={t('month.sidebar.tagline')}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <MonthMobileHeader
          currency={currency}
          year={valid ? year : undefined}
          month={valid ? month : undefined}
        />

        <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-[18px] px-5 py-5 lg:max-w-none lg:gap-[22px] lg:px-9 lg:py-7">
          {monthRecord ? (
            <MonthDesktopToolbar
              currency={currency}
              year={year}
              month={month}
              label={label}
            />
          ) : null}

          {monthRecord ? (
            <MonthTabNav tab={tab} onChange={setTab} />
          ) : null}

          <MonthPageHeading
            eyebrow={label.toUpperCase()}
            title={
              tab === 'scheduled'
                ? t('home.sidebar.scheduled')
                : tab === 'transactions'
                  ? t('home.sidebar.transactions')
                  : t(`month.tabs.${tab}`)
            }
            subtitle={
              tab === 'goals'
                ? t('month.goals.pageSubtitle')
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
                      return
                    }
                    if (tab === 'transactions') {
                      openAddTransaction()
                      return
                    }
                    form.openAdd({ tab: 'scheduled' })
                  }}
                  className="inline-flex shrink-0 items-center justify-center gap-[7px] rounded-[10px] bg-[#233b2b] px-[13px] py-[11px] text-[13px] font-semibold leading-[18px] text-white"
                >
                  <img
                    src={iconPlus}
                    alt=""
                    width={15}
                    height={15}
                    className="size-[15px]"
                  />
                  {tab === 'transactions'
                    ? t('month.transactions.addButton')
                    : tab === 'goals'
                      ? t('month.goals.addButton')
                      : t('month.scheduled.addButton')}
                </button>
              ) : null
            }
          />

          <QueryStatus
            loading={loading}
            hasData={hasData}
            error={error}
            actionError={actions.formError ?? transactionActions.formError}
            emptyMessage={
              !loading && hasData && !monthRecord ? t('month.notFound') : null
            }
          />

          {monthRecord ? (
            <div
              role="tabpanel"
              aria-labelledby={`month-tab-${tab}`}
              className="flex flex-col gap-8"
            >
              {tab === 'overview' ? (
                <OverviewTab
                  year={year}
                  month={month}
                  label={label}
                  summary={monthRecord.summary}
                  items={items}
                  currency={currency}
                  netWorthCents={netWorthCents}
                  onOpenWealth={() => setTab('wealth')}
                  onLogSpend={() => setLogSpendOpen(true)}
                />
              ) : null}

              {tab === 'scheduled' ? (
                <ScheduledTab
                  year={year}
                  month={month}
                  label={label}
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
      </div>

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
            onCancel={form.closeForm}
            onSubmit={submitItem}
          />
        </Modal>
      ) : null}

      {monthRecord ? (
        <Modal open={transactionFormOpen} onClose={closeTransactionForm}>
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
            onCancel={closeTransactionForm}
            onSubmit={submitTransaction}
          />
        </Modal>
      ) : null}

      {monthRecord ? (
        <Modal open={logSpendOpen} onClose={() => setLogSpendOpen(false)}>
          <LogSpendForm
            currency={currency}
            year={year}
            month={month}
            submitting={transactionActions.creating}
            onCancel={() => setLogSpendOpen(false)}
            onSubmit={async (input: TransactionInput) => {
              const ok = await transactionActions.create(input)
              if (!ok) return false
              const monthName = new Intl.DateTimeFormat(i18n.language, {
                month: 'long',
              }).format(new Date(year, month - 1, 1))
              notifySuccess({
                title: t('month.itemForm.logSpendBannerTitle'),
                hint: t('month.itemForm.logSpendBannerHint', {
                  name: input.name,
                  month: monthName,
                }),
              })
              setLogSpendOpen(false)
              return true
            }}
          />
        </Modal>
      ) : null}

      <ConfirmDialog {...confirmProps} />
    </div>
  )
}
