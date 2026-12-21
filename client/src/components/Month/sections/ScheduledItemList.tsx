import { useTranslation } from 'react-i18next'
import { formatMoney } from '../../../lib/format'
import { billDayLabel } from '../../../lib/homePulse'
import type { RecurringItem } from '../../../lib/types'
import { ActionsMenu } from '../../ui/ActionsMenu'

type Props = {
  year: number
  month: number
  title: string
  empty: string
  items: RecurringItem[]
  currency: string
  showDueDay?: boolean
  onTogglePaid: (item: RecurringItem) => void
  onEdit: (item: RecurringItem) => void
  onDelete: (item: RecurringItem) => void
  onToggleActive: (item: RecurringItem) => void
}

export function ScheduledItemList({
  year,
  month,
  title,
  empty,
  items,
  currency,
  showDueDay = false,
  onTogglePaid,
  onEdit,
  onDelete,
  onToggleActive,
}: Props) {
  const { t, i18n } = useTranslation()

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-[15px]">
      <h2 className="display text-[18px] font-bold leading-6 text-[var(--ink)]">
        {title}
      </h2>

      {items.length === 0 ? (
        <p className="text-[13px] leading-[18px] text-[var(--muted)]">{empty}</p>
      ) : (
        items.map((item) => {
          const isIncome = item.direction === 'INCOME'
          const dueHint =
            item.billingDay == null
              ? t('month.bills.undatedHint')
              : showDueDay
                ? billDayLabel(year, month, item.billingDay, i18n.language)
                : null
          return (
            <div key={item.id} className="flex flex-col gap-2.5">
              <div className="h-px w-full bg-[var(--line)]" />
              <div className="flex items-center gap-2.5">
                <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
                  <p
                    className={`truncate text-sm font-semibold leading-[19px] ${
                      item.active ? 'text-[var(--ink)]' : 'text-[var(--muted)]'
                    }`}
                  >
                    {item.name}
                    {!item.active ? ` · ${t('month.scheduled.statusOff')}` : ''}
                  </p>
                  {dueHint || isIncome ? (
                    <p className="text-xs leading-[17px] text-[var(--muted)]">
                      {dueHint}
                      {isIncome
                        ? `${dueHint ? ' · ' : ''}${t('common.direction.income')}`
                        : ''}
                    </p>
                  ) : null}
                </div>
                <p className="shrink-0 text-sm font-bold leading-[19px] tabular-nums text-[var(--ink)]">
                  {isIncome ? '+' : ''}
                  {formatMoney(item.amountCents, currency)}
                </p>
                <ActionsMenu
                  label={t('month.scheduled.itemActions')}
                  items={[
                    {
                      id: 'edit',
                      label: t('common.edit'),
                      onSelect: () => onEdit(item),
                    },
                    {
                      id: 'toggle',
                      label: item.active
                        ? t('common.disable')
                        : t('common.enable'),
                      onSelect: () => onToggleActive(item),
                    },
                    {
                      id: 'delete',
                      label: t('common.delete'),
                      onSelect: () => onDelete(item),
                      tone: 'danger',
                    },
                  ]}
                />
              </div>

              {item.active ? (
                <button
                  type="button"
                  onClick={() => onTogglePaid(item)}
                  className={
                    item.paid
                      ? 'inline-flex min-h-11 w-fit items-center rounded-[7px] bg-[var(--paid-soft)] px-3 py-2 text-[12px] font-semibold leading-[15px] text-[var(--paid)]'
                      : 'inline-flex min-h-11 w-fit items-center rounded-[7px] bg-[var(--unpaid-soft)] px-3 py-2 text-[12px] font-semibold leading-[15px] text-[var(--unpaid)]'
                  }
                >
                  {item.paid
                    ? t(
                        isIncome
                          ? 'month.bills.receivedBadge'
                          : 'month.bills.paidBadge',
                      )
                    : t(
                        isIncome
                          ? 'month.bills.expectedBadge'
                          : 'month.bills.unpaidBadge',
                      )}
                </button>
              ) : null}
            </div>
          )
        })
      )}
    </section>
  )
}
