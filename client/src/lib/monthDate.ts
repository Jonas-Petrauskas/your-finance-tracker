import { daysInMonth } from './runway'

function pad(value: number) {
  return String(value).padStart(2, '0')
}

export function monthDateValue(year: number, month: number, day: number) {
  return `${year}-${pad(month)}-${pad(day)}`
}

export function monthDateBounds(year: number, month: number) {
  return {
    min: monthDateValue(year, month, 1),
    max: monthDateValue(year, month, daysInMonth(year, month)),
  }
}

export function dayFromMonthDate(
  value: string,
  year: number,
  month: number,
) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null
  const nextYear = Number(match[1])
  const nextMonth = Number(match[2])
  const day = Number(match[3])
  if (nextYear !== year || nextMonth !== month) return null
  if (!Number.isInteger(day) || day < 1 || day > daysInMonth(year, month)) {
    return null
  }
  return day
}
