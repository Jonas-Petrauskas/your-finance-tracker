import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { useDialogDismiss } from '../../../hooks/useDialogDismiss'
import { monthName } from '../../../lib/homePulse'
import type { MonthListItem } from '../../../lib/types'

type Props = {
  open: boolean
  month: MonthListItem | null
  nextMonth: MonthListItem | null
  onConfirm: () => void
  onCancel: () => void
}

export function DeleteMonthConfirm({
  open,
  month,
  nextMonth,
  onConfirm,
  onCancel,
}: Props) {
  const { t, i18n } = useTranslation()
  const titleId = useId()
  const messageId = useId()
  const cancelRef = useRef<HTMLButtonElement>(null)
  useDialogDismiss(open, onCancel)

  useEffect(() => {
    if (open) cancelRef.current?.focus()
  }, [open])

  if (!open || !month || typeof document === 'undefined') return null

  const name = monthName(month.year, month.month, i18n.language)
  const nextName = nextMonth
    ? monthName(nextMonth.year, nextMonth.month, i18n.language)
    : null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-[#0b0c0b]/70"
        aria-label={t('home.deleteMonth.keep', { name })}
        onClick={onCancel}
      />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={messageId}
        className="relative z-10 flex w-full max-w-[510px] flex-col gap-[17px] rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-[18px] lg:p-8"
      >
        <div className="flex flex-col gap-1.5">
          <h2
            id={titleId}
            className="text-[28px] font-bold leading-[32px] tracking-[-1.2px] text-[var(--ink)] lg:text-[35px] lg:leading-[38px] lg:tracking-[-1.54px]"
          >
            {t('home.deleteMonth.title', { label: month.label })}
          </h2>
          <p id={messageId} className="text-sm leading-5 text-[var(--muted)]">
            {nextName
              ? t('home.deleteMonth.body', { name, nextName })
              : t('home.deleteMonth.bodySolo', { name })}
          </p>
        </div>

        <div className="rounded-[10px] bg-[var(--expense-soft)] p-3">
          <p className="text-[13px] font-bold leading-[19px] text-[var(--expense)]">
            {t('home.deleteMonth.warning')}
          </p>
        </div>

        <button
          ref={cancelRef}
          type="button"
          onClick={onCancel}
          className="inline-flex w-full items-center justify-center rounded-[10px] border border-[var(--line)] bg-[var(--panel)] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[var(--ink)]"
        >
          {t('home.deleteMonth.keep', { name })}
        </button>

        <button
          type="button"
          onClick={onConfirm}
          className="inline-flex w-full items-center justify-center rounded-[10px] bg-[var(--expense)] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[var(--on-accent)]"
        >
          {t('home.deleteMonth.confirm', { name })}
        </button>
      </div>
    </div>,
    document.body,
  )
}
