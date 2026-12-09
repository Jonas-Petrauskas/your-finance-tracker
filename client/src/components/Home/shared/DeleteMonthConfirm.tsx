import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import type { MonthListItem } from '../../../lib/types'

type Props = {
  open: boolean
  month: MonthListItem | null
  nextMonth: MonthListItem | null
  onConfirm: () => void
  onCancel: () => void
}

function monthLongName(year: number, month: number, locale: string) {
  return new Intl.DateTimeFormat(locale, { month: 'long' }).format(
    new Date(year, month - 1, 1),
  )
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
  const onCancelRef = useRef(onCancel)
  onCancelRef.current = onCancel

  useEffect(() => {
    if (!open) return
    cancelRef.current?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onCancelRef.current()
    }

    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  if (!open || !month || typeof document === 'undefined') return null

  const name = monthLongName(month.year, month.month, i18n.language)
  const nextName = nextMonth
    ? monthLongName(nextMonth.year, nextMonth.month, i18n.language)
    : null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-[var(--ink)]/40 backdrop-blur-[2px]"
        aria-label={t('home.deleteMonth.keep', { name })}
        onClick={onCancel}
      />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={messageId}
        className="relative z-10 flex w-full max-w-[510px] flex-col gap-[17px] rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-[18px] shadow-xl lg:p-8"
      >
        <div className="flex flex-col gap-1.5">
          <p className="text-[10px] font-bold leading-[14px] tracking-[1.2px] text-[var(--muted)]">
            {t('home.deleteMonth.eyebrow')}
          </p>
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
          className="inline-flex w-full items-center justify-center rounded-[10px] bg-[var(--expense)] px-[14px] py-[11px] text-[13px] font-bold leading-[19px] text-[var(--panel)]"
        >
          {t('home.deleteMonth.confirm', { name })}
        </button>
      </div>
    </div>,
    document.body,
  )
}
