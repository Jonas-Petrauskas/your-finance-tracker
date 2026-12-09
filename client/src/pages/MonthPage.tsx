import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import iconPlus from '../assets/home/icon-plus.svg'
import { AppSidebar } from '../components/Home/shared/AppSidebar'
import type { SidebarNavKey } from '../components/Home/shared/AppSidebar'
import { BillsTab } from '../components/Month/sections/BillsTab'
import { GoalsTab } from '../components/Month/sections/GoalsTab'
import { OverviewTab } from '../components/Month/sections/OverviewTab'
import { PlanTab } from '../components/Month/sections/PlanTab'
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
import { useConfirmDialog } from '../hooks/useConfirmDialog'
import { useMonthWorkspace } from '../hooks/useMonthWorkspace'
import { notifySuccess } from '../lib/notify'
import type { ItemInput } from '../lib/types'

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
    expenses,
    incomes,
    goals,
    tab,
    setTab,
    form,
    actions,
    netWorthCents,
    submitItem,
  } = useMonthWorkspace()

  const label =
    monthRecord?.label ??
    (valid ? `${year}-${month}` : t('month.titleFallback'))
  const activeKey = (tab === 'overview' ||
  tab === 'plan' ||
  tab === 'bills' ||
  tab === 'wealth' ||
  tab === 'goals'
    ? tab
    : 'overview') as SidebarNavKey

  return (
    <div className="flex min-h-svh w-full bg-[var(--paper)] text-[var(--ink)]">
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
            title={t(`month.tabs.${tab}`)}
            subtitle={
              tab === 'goals'
                ? t('month.goals.pageSubtitle')
                : t(`month.${tab}.subtitle`, {
                    defaultValue: t('month.overview.subtitle'),
                  })
            }
            action={
              monthRecord &&
              (tab === 'plan' || tab === 'bills' || tab === 'goals') ? (
                <button
                  type="button"
                  onClick={() => {
                    if (tab === 'goals') {
                      setGoalsAddSignal((value) => value + 1)
                      return
                    }
                    form.openAdd(
                      tab === 'bills'
                        ? { tab: 'bills', intent: 'bill' }
                        : { tab: 'plan', intent: 'plan' },
                    )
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
                  {tab === 'bills'
                    ? t('month.bills.addBill')
                    : tab === 'goals'
                      ? t('month.goals.addButton')
                      : t('month.plan.addItem')}
                </button>
              ) : null
            }
          />

          <QueryStatus
            loading={loading}
            hasData={hasData}
            error={error}
            actionError={actions.formError}
            emptyMessage={
              !loading && hasData && !monthRecord ? t('month.notFound') : null
            }
          />

          {monthRecord ? (
            <>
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

                {tab === 'plan' ? (
                  <PlanTab
                    year={year}
                    month={month}
                    currency={currency}
                    items={items}
                    expenses={expenses}
                    incomes={incomes}
                    onOpenAdd={() =>
                      form.openAdd({ tab: 'plan', intent: 'plan' })
                    }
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

                {tab === 'bills' ? (
                  <BillsTab
                    year={year}
                    month={month}
                    label={label}
                    items={items}
                    currency={currency}
                    onTogglePaid={(item) => void actions.togglePaid(item)}
                    onOpenAdd={() =>
                      form.openAdd({ tab: 'bills', intent: 'bill' })
                    }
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
            </>
          ) : null}
        </main>
      </div>

      {monthRecord ? (
        <Modal open={form.formOpen} onClose={form.closeForm}>
          <ItemForm
            key={`${form.editing?.id ?? 'create'}-${form.intent}`}
            initial={form.editing}
            intent={form.intent}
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
        <Modal open={logSpendOpen} onClose={() => setLogSpendOpen(false)}>
          <LogSpendForm
            currency={currency}
            year={year}
            month={month}
            submitting={actions.creating}
            onCancel={() => setLogSpendOpen(false)}
            onSubmit={async (input: ItemInput) => {
              const ok = await actions.create(input)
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
