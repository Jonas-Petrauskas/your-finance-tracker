import { useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { HomeMonthStart } from '../components/Home/sections/HomeMonthStart'
import { HomeMonthsSection } from '../components/Home/sections/HomeMonthsSection'
import { HomeSquares } from '../components/Home/sections/HomeSquares'
import { HomeWeekCheck } from '../components/Home/sections/HomeWeekCheck'
import { WeekPulseSkeleton } from '../components/Home/sections/WeekPulseSkeleton'
import { AddNextMonthButton } from '../components/Home/shared/AddNextMonthButton'
import { DeleteMonthConfirm } from '../components/Home/shared/DeleteMonthConfirm'
import { useSignedInChrome } from '../hooks/useSignedInChrome'
import { Modal } from '../components/ui/Modal'
import { QueryStatus } from '../components/ui/QueryStatus'
import { TransactionForm } from '../components/ui/TransactionForm'
import { useAddMonthTransaction } from '../hooks/useAddMonthTransaction'
import { useHomeMonths } from '../hooks/useHomeMonths'
import { useHomePulse } from '../hooks/useHomePulse'
import { monthName, pickMonthToAdd } from '../lib/homePulse'
import { homeTiles } from '../lib/homeTiles'
import type { MonthListItem } from '../lib/types'

function monthKey(month: MonthListItem) {
  return month.year * 12 + month.month
}

export function HomePage() {
  const { i18n } = useTranslation()
  const {
    months,
    currency,
    loading,
    error,
    hasData,
    actionError,
    creating,
    addNextMonth,
    removeMonth,
    highlightedMonth,
    refetch: refetchHome,
  } = useHomeMonths()
  const pulseState = useHomePulse()
  const focus = pulseState.focus
  const [pendingDelete, setPendingDelete] = useState<MonthListItem | null>(null)
  const [addOpen, setAddOpen] = useState(false)
  const addCloseRef = useRef<() => void>(() => setAddOpen(false))
  const { saving, addError, submitAdd } = useAddMonthTransaction(focus)
  useSignedInChrome({
    activeKey: 'months',
    focusLabel: focus?.label ?? null,
    focusYear: focus?.year ?? null,
    focusMonth: focus?.month ?? null,
    focusReady: hasData,
    onAdd: focus ? () => setAddOpen(true) : undefined,
  })

  const nextMonth = useMemo(() => {
    if (!pendingDelete) return null
    const key = monthKey(pendingDelete)
    return (
      months
        .filter((month) => monthKey(month) > key)
        .sort((a, b) => monthKey(a) - monthKey(b))[0] ?? null
    )
  }, [months, pendingDelete])

  const monthToAdd = pickMonthToAdd(months)
  const addMonthName = monthName(monthToAdd.year, monthToAdd.month, i18n.language)
  const addMonthButton = (
    <AddNextMonthButton
      monthName={addMonthName}
      creating={creating}
      primary={monthToAdd.started}
      onClick={() => void addNextMonth()}
    />
  )
  const { pulse } = pulseState
  const showPulse = pulse != null || (hasData && pulseState.loading)

  return (
    <>
        <main className="flex w-full min-w-0 flex-1 flex-col gap-[18px] px-5 pt-1 pb-4 md:gap-[22px] md:px-9 md:pb-7">
          <QueryStatus
            loading={loading}
            hasData={hasData}
            error={error || pulseState.error}
            actionError={actionError}
            onRetry={() => {
              void Promise.all([refetchHome(), pulseState.refetch()])
            }}
          />

          {hasData && monthToAdd.started ? (
            <HomeMonthStart monthName={addMonthName} addButton={addMonthButton} />
          ) : null}

          <div className="home-layout">
            {pulse ? (
              <div className="home-main">
                <HomeWeekCheck pulse={pulse} currency={pulseState.currency} />
                <HomeSquares
                  tiles={homeTiles({
                    pulse,
                    currency: pulseState.currency,
                    items: pulseState.items,
                    transactions: pulseState.transactions,
                  })}
                />
              </div>
            ) : showPulse ? (
              <WeekPulseSkeleton />
            ) : null}

            {hasData ? (
              <HomeMonthsSection
                months={months}
                currency={currency}
                addMonthName={addMonthName}
                addButton={monthToAdd.started ? null : addMonthButton}
                highlightedYear={highlightedMonth?.year ?? null}
                highlightedMonth={highlightedMonth?.month ?? null}
                onDelete={setPendingDelete}
              />
            ) : null}
          </div>
        </main>

      <DeleteMonthConfirm
        open={pendingDelete != null}
        month={pendingDelete}
        nextMonth={nextMonth}
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          const target = pendingDelete
          setPendingDelete(null)
          if (target) void removeMonth(target)
        }}
      />

      {focus ? (
        <Modal open={addOpen} onClose={() => addCloseRef.current()}>
          <TransactionForm
            year={focus.year}
            month={focus.month}
            monthLabel={focus.label}
            currency={pulseState.currency}
            submitting={saving}
            submitError={addError}
            onCancel={() => setAddOpen(false)}
            onBindClose={(requestClose) => {
              addCloseRef.current = requestClose
            }}
            onSubmit={submitAdd}
          />
        </Modal>
      ) : null}
    </>
  )
}
