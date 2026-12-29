import { isCurrentMonth } from './runway'

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/** Monday of the week containing `date`. */
function mondayOf(date: Date) {
  const monday = startOfDay(date)
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))
  return monday
}

export type ScheduledWeekDay = {
  year: number
  month: number
  date: number
  weekdayIndex: number
  inMonth: boolean
  isToday: boolean
}

const WEEKDAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const

export function scheduledWeekdayKey(index: number) {
  return WEEKDAY_KEYS[index] ?? 'mon'
}

export function scheduledWeekDays(
  year: number,
  month: number,
  today = new Date(),
): ScheduledWeekDay[] {
  const anchor = isCurrentMonth(year, month, today)
    ? today
    : new Date(year, month - 1, 1)
  const monday = mondayOf(anchor)
  const todayStart = startOfDay(today).getTime()

  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(monday)
    day.setDate(monday.getDate() + index)
    const dayYear = day.getFullYear()
    const dayMonth = day.getMonth() + 1
    const date = day.getDate()
    const inMonth = dayYear === year && dayMonth === month
    return {
      year: dayYear,
      month: dayMonth,
      date,
      weekdayIndex: index,
      inMonth,
      isToday: day.getTime() === todayStart,
    }
  })
}

export function scheduledDayHeading(
  year: number,
  month: number,
  day: number,
  locale = 'en',
) {
  const resolved = locale === 'en' ? 'en-GB' : locale
  return new Date(year, month - 1, day).toLocaleDateString(resolved, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}
