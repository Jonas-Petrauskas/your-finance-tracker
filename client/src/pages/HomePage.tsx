import { useMemo, useRef, useState } from 'react'
import { HomeMonthsSection } from '../components/Home/sections/HomeMonthsSection'
import { HomeSquares } from '../components/Home/sections/HomeSquares'
import { HomeWeekCheck } from '../components/Home/sections/HomeWeekCheck'
import { WeekPulseSkeleton } from '../components/Home/sections/WeekPulseSkeleton'
import { AddNextMonthButton } from '../components/Home/shared/AddNextMonthButton'
import { DeleteMonthConfirm } from '../components/Home/shared/DeleteMonthConfirm'
import { SignedInShell } from '../components/Home/shared/SignedInShell'
import { Modal } from '../components/ui/Modal'
import { QueryStatus } from '../components/ui/QueryStatus'
import { TransactionForm } from '../components/ui/TransactionForm'
import { useAddMonthTransaction } from '../hooks/useAddMonthTransaction'
import { useHomeMonths } from '../hooks/useHomeMonths'
import { useHomePulse } from '../hooks/useHomePulse'
import type { MonthListItem } from '../lib/types'

function monthKey(month: MonthListItem) {
  return month.year * 12 + month.month
}

export function HomePage() {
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

  const nextMonth = useMemo(() => {
    if (!pendingDelete) return null
    const key = monthKey(pendingDelete)
    return (
      months
        .filter((month) => monthKey(month) > key)
        .sort((a, b) => monthKey(a) - monthKey(b))[0] ?? null
    )
  }, [months, pendingDelete])

  return (
    <SignedInShell
      activeKey="months"
      focusLabel={focus?.label ?? null}
      focusYear={focus?.year ?? null}
      focusMonth={focus?.month ?? null}
      focusReady={hasData}
      onAdd={focus ? () => setAddOpen(true) : undefined}
    >
        <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-[18px] px-5 py-5 lg:max-w-none lg:gap-[22px] lg:px-9 lg:py-7">
          <QueryStatus
            loading={loading}
            hasData={hasData}
            error={error || pulseState.error}
            actionError={actionError}
            onRetry={() => {
              void Promise.all([refetchHome(), pulseState.refetch()])
            }}
          />

          {pulseState.pulse || (hasData && pulseState.loading) ? (
            pulseState.pulse ? (
              <>
                <HomeWeekCheck
                  pulse={pulseState.pulse}
                  currency={pulseState.currency}
                />
                <HomeSquares
                  pulse={pulseState.pulse}
                  currency={pulseState.currency}
                  items={pulseState.items}
                  transactions={pulseState.transactions}
                />
              </>
            ) : (
              <WeekPulseSkeleton />
            )
          ) : null}

          <div className="flex justify-start">
            <AddNextMonthButton
              creating={creating}
              onClick={() => void addNextMonth()}
            />
          </div>

          <HomeMonthsSection
            months={months}
            currency={currency}
            hasData={hasData}
            highlightedYear={highlightedMonth?.year ?? null}
            highlightedMonth={highlightedMonth?.month ?? null}
            onDelete={setPendingDelete}
          />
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
    </SignedInShell>
  )
}
