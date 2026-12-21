import { describe, expect, it } from 'vitest'
import {
  clampSelectedDay,
  defaultScheduledDay,
  scheduledDayHeading,
  scheduledWeekDays,
} from './scheduledWeek'

describe('defaultScheduledDay', () => {
  it('uses today in the open month', () => {
    expect(defaultScheduledDay(2026, 12, new Date(2026, 11, 21))).toBe(21)
  })

  it('uses day 1 in another month', () => {
    expect(defaultScheduledDay(2026, 11, new Date(2026, 11, 21))).toBe(1)
  })
})

describe('scheduledWeekDays', () => {
  it('returns the Monday week that holds 21 December 2026', () => {
    const days = scheduledWeekDays(2026, 12, new Date(2026, 11, 21))
    expect(days.map((day) => day.date)).toEqual([21, 22, 23, 24, 25, 26, 27])
    expect(days.every((day) => day.inMonth)).toBe(true)
    expect(days[0]?.isToday).toBe(true)
  })

  it('marks days outside the open month', () => {
    const days = scheduledWeekDays(2026, 12, new Date(2026, 11, 1))
    expect(days[0]?.inMonth).toBe(false)
    expect(days[0]?.month).toBe(11)
    expect(days.some((day) => day.date === 1 && day.inMonth)).toBe(true)
  })
})

describe('scheduledDayHeading', () => {
  it('names Monday 21 December', () => {
    expect(scheduledDayHeading(2026, 12, 21, 'en-GB')).toBe(
      'Monday 21 December',
    )
    expect(scheduledDayHeading(2026, 12, 21, 'en')).toBe('Monday 21 December')
  })
})

describe('clampSelectedDay', () => {
  it('keeps the day inside the month', () => {
    expect(clampSelectedDay(31, 2026, 2)).toBe(28)
  })
})
