import { daysInMonth } from './runway'

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/** Monday-start week containing `today`. */
export function weekContaining(today = new Date()) {
  const start = startOfDay(today)
  const day = start.getDay()
  const mondayOffset = day === 0 ? -6 : 1 - day
  const monday = new Date(start)
  monday.setDate(start.getDate() + mondayOffset)
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  return { monday, sunday }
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

export function defaultScheduledDay(
  year: number,
  month: number,
  today = new Date(),
) {
  if (today.getFullYear() === year && today.getMonth() + 1 === month) {
    return today.getDate()
  }
  return 1
}

export function scheduledWeekDays(
  year: number,
  month: number,
  today = new Date(),
): ScheduledWeekDay[] {
  const anchor =
    today.getFullYear() === year && today.getMonth() + 1 === month
      ? today
      : new Date(year, month - 1, 1)
  const { monday } = weekContaining(anchor)
  const todayStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  ).getTime()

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
      isToday:
        new Date(dayYear, dayMonth - 1, date).getTime() === todayStart,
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

export function clampSelectedDay(day: number, year: number, month: number) {
  return Math.min(Math.max(1, day), daysInMonth(year, month))
}
