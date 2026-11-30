import { UserButton } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { MonthList } from '../components/Home/sections/MonthList'
import { WeekPulse } from '../components/Home/sections/WeekPulse'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { QueryStatus } from '../components/ui/QueryStatus'
import { useConfirmDialog } from '../hooks/useConfirmDialog'
import { useHomeMonths } from '../hooks/useHomeMonths'
import { useHomePulse } from '../hooks/useHomePulse'

export function HomePage() {
  const { t } = useTranslation()
  const { requestConfirm, confirmProps } = useConfirmDialog()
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
  } = useHomeMonths()
  const pulseState = useHomePulse()

  return (
    <div className="mx-auto flex min-h-svh max-w-3xl flex-col gap-8 px-4 py-8 sm:px-6">
      <header className="flex flex-col gap-4 text-left sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-(--muted)">
            {t('home.eyebrow')}
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-(--ink) sm:text-4xl">
            {t('home.title')}
          </h1>
          <p className="mt-2 max-w-xl text-(--muted)">{t('home.subtitle')}</p>
        </div>
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <button
            type="button"
            disabled={creating}
            onClick={() => void addNextMonth()}
            className="btn-primary px-4 py-2 text-sm disabled:opacity-50"
          >
            {creating ? t('home.addingNextMonth') : t('home.addNextMonth')}
          </button>
          <UserButton />
        </div>
      </header>

      <QueryStatus
        loading={loading}
        hasData={hasData}
        error={error}
        actionError={actionError}
      />

      {pulseState.pulse ? (
        <WeekPulse pulse={pulseState.pulse} currency={pulseState.currency} />
      ) : null}

      {hasData && months.length === 0 ? (
        <div className="rounded-xl border border-dashed border-(--line) bg-white/70 px-4 py-8 text-center text-(--muted)">
          {t('home.emptyMonths')}
        </div>
      ) : null}

      {months.length > 0 ? (
        <div className="grid gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-(--muted)">
            {t('home.monthsHeading')}
          </h2>
          <MonthList
            months={months}
            currency={currency}
            onDelete={(month) => {
              void (async () => {
                const ok = await requestConfirm(
                  t('home.confirmDeleteMonth', { label: month.label }),
                )
                if (ok) await removeMonth(month)
              })()
            }}
          />
        </div>
      ) : null}

      <ConfirmDialog {...confirmProps} />
    </div>
  )
}
