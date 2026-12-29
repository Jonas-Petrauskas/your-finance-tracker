export function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate()
}

export function isCurrentMonth(
  year: number,
  month: number,
  today = new Date(),
): boolean {
  return today.getFullYear() === year && today.getMonth() + 1 === month
}

export function clampBillingDay(
  day: number,
  year: number,
  month: number,
): number {
  return Math.min(day, daysInMonth(year, month))
}

/** Today in the current month, otherwise the first day. */
export function defaultMonthDay(
  year: number,
  month: number,
  today = new Date(),
): number {
  return isCurrentMonth(year, month, today) ? today.getDate() : 1
}

export type RunwayStats = {
  daysRemaining: number
  dailyBudgetCents: number
}

export function computeRunway(
  year: number,
  month: number,
  leftCents: number,
  today = new Date(),
): RunwayStats {
  const totalDays = daysInMonth(year, month)
  const dayOfMonth = defaultMonthDay(year, month, today)
  const daysRemaining = Math.max(1, totalDays - dayOfMonth + 1)

  return {
    daysRemaining,
    dailyBudgetCents: Math.floor(leftCents / daysRemaining),
  }
}
