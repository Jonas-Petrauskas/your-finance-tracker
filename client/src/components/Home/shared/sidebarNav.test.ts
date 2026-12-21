import { describe, expect, it } from 'vitest'
import { phoneNavActive, sidebarItems } from './sidebarNav'

describe('sidebarItems', () => {
  it('points month destinations at the focus month', () => {
    const items = sidebarItems(2026, 12)
    expect(items.find((item) => item.key === 'scheduled')?.to).toBe(
      '/months/2026/12?tab=scheduled',
    )
    expect(items.find((item) => item.key === 'settings')?.to).toBe('/settings')
  })

  it('disables month destinations when no month exists', () => {
    const items = sidebarItems(null, null)
    expect(items.find((item) => item.key === 'transactions')?.to).toBeNull()
    expect(items.find((item) => item.key === 'months')?.to).toBe('/months')
  })
})

describe('phoneNavActive', () => {
  it('keeps the four phone destinations and sends the rest to More', () => {
    expect(phoneNavActive('months')).toBe('months')
    expect(phoneNavActive('scheduled')).toBe('scheduled')
    expect(phoneNavActive('overview')).toBe('more')
    expect(phoneNavActive('settings')).toBe('more')
    expect(phoneNavActive('wealth')).toBe('more')
  })
})
