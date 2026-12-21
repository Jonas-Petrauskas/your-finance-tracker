import { useQuery } from '@apollo/client'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { GET_HOME } from '../../../graphql/operations'
import { formatMoney } from '../../../lib/format'
import { monthTabPath } from '../../../lib/homePulse'
import {
  categoryLabel,
  type Category,
  type MonthListItem,
  type Transaction,
} from '../../../lib/types'
import {
  categoriesInMonth,
  chartThroughDay,
  filterTransactions,
  groupTransactionsByDay,
  monthChartBuckets,
  periodOptionValue,
  periodOptionsForMonths,
  spendByCategory,
} from '../../../lib/transactionsMonth'
import { TransactionsCategoryTotals } from './TransactionsCategoryTotals'
import { TransactionsDayList } from './TransactionsDayList'
import { TransactionsFilters } from './TransactionsFilters'
import { TransactionsMonthChart } from './TransactionsMonthChart'

type Props = {
  year: number
  month: number
  transactions: Transaction[]
  currency: string
  onOpenAdd: () => void
  onEdit: (transaction: Transaction) => void
  onDelete: (transaction: Transaction) => void
}

type HomeData = {
  months: MonthListItem[]
}

export function TransactionsTab({
  year,
  month,
  transactions,
  currency,
  onOpenAdd,
  onEdit,
  onDelete,
}: Props) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { data } = useQuery<HomeData>(GET_HOME)
  const [today] = useState(() => new Date())
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | 'ALL'>('ALL')

  const currentYear = today.getFullYear()
  const currentMonth = today.getMonth() + 1
  const months = data?.months ?? []
  const thisMonthExists = months.some(
    (item) => item.year === currentYear && item.month === currentMonth,
  )
  const resetYear = thisMonthExists ? currentYear : year
  const resetMonth = thisMonthExists ? currentMonth : month

  const visible = useMemo(
    () =>
      filterTransactions(transactions, {
        query,
        category,
        categoryName: categoryLabel,
        formattedAmount: (amountCents) => formatMoney(amountCents, currency),
      }),
    [transactions, query, category, currency],
  )

  const throughDay = chartThroughDay(year, month, today)
  const desktopBuckets = useMemo(
    () =>
      monthChartBuckets(
        year,
        month,
        visible,
        throughDay,
      ),
    [year, month, visible, throughDay],
  )
  const phoneBuckets = useMemo(
    () => desktopBuckets.filter((bucket) => !bucket.later),
    [desktopBuckets],
  )
  const categoryRows = useMemo(() => spendByCategory(visible), [visible])
  const groups = useMemo(() => groupTransactionsByDay(visible), [visible])
  const monthCategories = useMemo(
    () => categoriesInMonth(transactions),
    [transactions],
  )

  const addButton = (
    <button
      type="button"
      onClick={onOpenAdd}
      className="inline-flex min-h-12 w-full items-center justify-center rounded-[12px] bg-[var(--brand)] px-4 text-[15px] font-bold text-[var(--on-accent)]"
    >
      {t('month.transactions.addButton')}
    </button>
  )

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--panel)] px-4 py-8 text-center text-[var(--muted)]">
          {t('month.transactions.empty')}
        </div>
        <div className="sticky bottom-[calc(80px+env(safe-area-inset-bottom,0px))] z-30 md:static">
          {addButton}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 pb-2">
      <TransactionsFilters
        query={query}
        onQuery={setQuery}
        periodValue={periodOptionValue(year, month)}
        periodOptions={periodOptionsForMonths(
          months,
          t('month.transactions.thisMonth'),
          resetYear,
          resetMonth,
        )}
        onPeriod={(value) => {
          const [nextYear, nextMonth] = value.split('-').map(Number)
          if (!nextYear || !nextMonth) return
          if (nextYear === year && nextMonth === month) {
            setQuery('')
            setCategory('ALL')
            return
          }
          navigate(monthTabPath(nextYear, nextMonth, 'transactions'))
        }}
        category={category}
        categories={monthCategories}
        categoryName={categoryLabel}
        onCategory={setCategory}
      />
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start">
        <div className="lg:hidden">
          <TransactionsMonthChart
            buckets={phoneBuckets}
            currency={currency}
            compact
          />
        </div>
        <div className="hidden min-w-0 flex-[1.2] lg:block">
          <TransactionsMonthChart buckets={desktopBuckets} currency={currency} />
        </div>
        <div className="min-w-0 lg:flex-[0.8]">
          <TransactionsCategoryTotals rows={categoryRows} currency={currency} />
        </div>
      </div>
      <TransactionsDayList
        year={year}
        month={month}
        groups={groups}
        currency={currency}
        empty={
          query || category !== 'ALL'
            ? t('month.transactions.noMatch')
            : t('month.transactions.empty')
        }
        onEdit={onEdit}
        onDelete={onDelete}
      />
      <div className="sticky bottom-[calc(80px+env(safe-area-inset-bottom,0px))] z-30 bg-[var(--paper)] py-2 md:static md:bg-transparent md:py-0">
        {addButton}
      </div>
    </div>
  )
}
