import { useAuth } from '@clerk/react'
import { useMutation, useQuery } from '@apollo/client'
import { useMemo, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { BrandMark } from '../components/Home/shared/BrandMark'
import { LoadingState } from '../components/ui/LoadingState'
import {
  CREATE_ITEM,
  CREATE_NEXT_MONTH,
  GET_HOME,
  SET_MONTH_BALANCES,
} from '../graphql/operations'
import { amountToCents, balanceToCents, graphqlErrorMessage } from '../lib/format'
import {
  markSetupCompleted,
  readSetupProgress,
  writeSetupProgress,
  type SetupProgress,
} from '../lib/setupProgress'
import type { MonthListItem } from '../lib/types'

type HomeData = {
  months: MonthListItem[]
  settings: { currency: string }
}

const DAYS = Array.from({ length: 28 }, (_, i) => i + 1)

export function SetupPage() {
  const { t } = useTranslation()
  const { userId, isLoaded } = useAuth()
  const navigate = useNavigate()
  const { data, loading } = useQuery<HomeData>(GET_HOME, { skip: !userId })
  const [createNextMonth] = useMutation(CREATE_NEXT_MONTH, {
    refetchQueries: [{ query: GET_HOME }],
  })
  const [createItem] = useMutation(CREATE_ITEM)
  const [setBalances] = useMutation(SET_MONTH_BALANCES)

  const initial = useMemo(
    () => readSetupProgress(userId),
    [userId],
  )

  const [step, setStep] = useState<'payday' | 'cash'>(
    initial.step === 'cash' ? 'cash' : 'payday',
  )
  const [paydayDay, setPaydayDay] = useState(
    initial.paydayDay != null ? String(initial.paydayDay) : '1',
  )
  const [paydayAmount, setPaydayAmount] = useState(
    initial.paydayAmountCents != null
      ? (initial.paydayAmountCents / 100).toFixed(2)
      : '',
  )
  const [cash, setCash] = useState(
    initial.cashCents != null ? (initial.cashCents / 100).toFixed(2) : '',
  )
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const currency = data?.settings.currency ?? 'EUR'
  const months = data?.months ?? []

  if (!isLoaded || (userId && loading && !data)) {
    return (
      <div className="flex min-h-svh w-full items-start justify-center bg-[var(--paper)] px-5 py-10 text-[var(--ink)]">
        <div className="w-full max-w-md">
          <LoadingState label={t('setup.loading')} />
        </div>
      </div>
    )
  }

  if (!userId) {
    return <Navigate to="/" replace />
  }

  if (initial.completed) {
    return <Navigate to="/months" replace />
  }

  function persist(next: SetupProgress) {
    if (!userId) return
    writeSetupProgress(userId, next)
  }

  function onPaydayContinue(event: FormEvent) {
    event.preventDefault()
    setError(null)
    const day = Number(paydayDay)
    const amountCents = amountToCents(paydayAmount)
    if (!Number.isInteger(day) || day < 1 || day > 28) {
      setError(t('setup.errors.paydayDay'))
      return
    }
    if (amountCents == null) {
      setError(t('setup.errors.paydayAmount'))
      return
    }
    persist({
      step: 'cash',
      paydayDay: day,
      paydayAmountCents: amountCents,
      cashCents: initial.cashCents,
      completed: false,
    })
    setStep('cash')
  }

  async function onCashFinish(event: FormEvent) {
    event.preventDefault()
    if (!userId) return
    setError(null)
    const cashCents = balanceToCents(cash)
    if (cashCents == null) {
      setError(t('setup.errors.cash'))
      return
    }

    const day = Number(paydayDay)
    const amountCents = amountToCents(paydayAmount)
    if (!Number.isInteger(day) || amountCents == null) {
      setStep('payday')
      setError(t('setup.errors.paydayAmount'))
      return
    }

    setSaving(true)
    try {
      let monthList = months
      if (monthList.length === 0) {
        const created = await createNextMonth()
        const next = created.data?.createNextMonth as MonthListItem | undefined
        if (!next) throw new Error(t('setup.errors.save'))
        monthList = [next]
      }

      const now = new Date()
      const focus =
        monthList.find(
          (month) =>
            month.year === now.getFullYear() &&
            month.month === now.getMonth() + 1,
        ) ?? monthList[0]

      await createItem({
        variables: {
          monthId: focus.id,
          input: {
            name: t('setup.paydayItemName'),
            amountCents,
            direction: 'INCOME',
            category: 'OTHER',
            billingDay: day,
            notes: null,
            active: true,
            oneOff: false,
          },
        },
      })

      await setBalances({
        variables: {
          monthId: focus.id,
          bankBalanceCents: cashCents,
          savingsCents: focus.savingsCents ?? 0,
        },
      })

      markSetupCompleted(userId)
      persist({
        step: 'done',
        paydayDay: day,
        paydayAmountCents: amountCents,
        cashCents,
        completed: true,
      })
      navigate('/months', { replace: true })
    } catch (err) {
      setError(graphqlErrorMessage(err, t('setup.errors.save')))
    } finally {
      setSaving(false)
    }
  }

  const stepIndex = step === 'payday' ? 1 : 2

  return (
    <div className="flex min-h-svh w-full flex-col bg-[var(--paper)] text-[var(--ink)]">
      <header className="flex items-center border-b border-[var(--line)] bg-[var(--panel)] px-5 py-[15px] lg:px-11">
        <BrandMark />
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-8 px-5 py-8 lg:py-12">
        <p className="text-[13px] font-semibold text-[var(--muted)]">
          {t('setup.progress', { current: stepIndex, total: 2 })}
        </p>

        {step === 'payday' ? (
          <form className="flex flex-col gap-6" onSubmit={onPaydayContinue}>
            <div className="flex flex-col gap-2">
              <h1 className="display text-[32px] font-bold leading-9 tracking-[-0.03em] lg:text-[40px] lg:leading-[44px]">
                {t('setup.payday.title')}
              </h1>
              <p className="text-[15px] leading-[22px] text-[var(--muted)]">
                {t('setup.payday.subtitle')}
              </p>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[var(--ink)]">
                {t('setup.payday.dayLabel')}
              </span>
              <select
                value={paydayDay}
                onChange={(event) => setPaydayDay(event.target.value)}
                className="min-h-11 rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 text-[15px] font-medium text-[var(--ink)] outline-none focus:border-[var(--brand-accent)]"
              >
                {DAYS.map((day) => (
                  <option key={day} value={day}>
                    {t('setup.payday.dayOption', { day })}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[var(--ink)]">
                {t('setup.payday.amountLabel')}
              </span>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[15px] font-medium text-[var(--muted)]">
                  {currency}
                </span>
                <input
                  inputMode="decimal"
                  autoComplete="off"
                  value={paydayAmount}
                  onChange={(event) => setPaydayAmount(event.target.value)}
                  placeholder="0.00"
                  className="min-h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] py-[11px] pl-14 pr-3 text-[15px] font-medium text-[var(--ink)] outline-none placeholder:text-[var(--muted)]/50 focus:border-[var(--brand-accent)]"
                />
              </div>
            </label>

            {error ? (
              <p className="text-sm text-[var(--expense)]" role="alert">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[var(--brand-accent)] px-4 text-[13px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--panel)]"
            >
              {t('setup.continue')}
            </button>
          </form>
        ) : (
          <form className="flex flex-col gap-6" onSubmit={onCashFinish}>
            <div className="flex flex-col gap-2">
              <h1 className="display text-[32px] font-bold leading-9 tracking-[-0.03em] lg:text-[40px] lg:leading-[44px]">
                {t('setup.cash.title')}
              </h1>
              <p className="text-[15px] leading-[22px] text-[var(--muted)]">
                {t('setup.cash.subtitle')}
              </p>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-[var(--ink)]">
                {t('setup.cash.amountLabel')}
              </span>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[15px] font-medium text-[var(--muted)]">
                  {currency}
                </span>
                <input
                  inputMode="decimal"
                  autoComplete="off"
                  value={cash}
                  onChange={(event) => setCash(event.target.value)}
                  placeholder="0.00"
                  className="min-h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] py-[11px] pl-14 pr-3 text-[15px] font-medium text-[var(--ink)] outline-none placeholder:text-[var(--muted)]/50 focus:border-[var(--brand-accent)]"
                />
              </div>
            </label>

            {error ? (
              <p className="text-sm text-[var(--expense)]" role="alert">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[var(--brand-accent)] px-4 text-[13px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--panel)] disabled:opacity-50"
            >
              {saving ? t('setup.saving') : t('setup.finish')}
            </button>

            <button
              type="button"
              onClick={() => {
                setError(null)
                setStep('payday')
              }}
              className="text-[13px] font-semibold text-[var(--muted)] underline-offset-2 hover:underline"
            >
              {t('setup.back')}
            </button>
          </form>
        )}

        <p className="text-[13px] leading-[18px] text-[var(--muted)]">
          {t('setup.billsLater')}{' '}
          <Link to="/months" className="font-semibold text-[var(--ink)] underline-offset-2 hover:underline">
            {t('setup.openHome')}
          </Link>
        </p>
      </main>
    </div>
  )
}
