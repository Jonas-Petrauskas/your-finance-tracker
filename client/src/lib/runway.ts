export function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate()
}

export function clampBillingDay(
  day: number,
  year: number,
  month: number,
): number {
  return Math.min(day, daysInMonth(year, month))
}

export type RunwayStats = {
  daysRemaining: number
  daysInMonth: number
  dailyBudgetCents: number
}

export function computeRunway(
  year: number,
  month: number,
  leftCents: number,
  today = new Date(),
): RunwayStats {
  const totalDays = daysInMonth(year, month)
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() + 1 === month
  const dayOfMonth = isCurrentMonth ? today.getDate() : 1
  const daysRemaining = Math.max(1, totalDays - dayOfMonth + 1)

  return {
    daysRemaining,
    daysInMonth: totalDays,
    dailyBudgetCents: Math.floor(leftCents / daysRemaining),
  }
}
