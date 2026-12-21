import { afterEach, describe, expect, it } from 'vitest'
import { clearNavFocus, readNavFocus, writeNavFocus } from './navFocus'

afterEach(() => {
  clearNavFocus()
})

describe('navFocus', () => {
  it('round-trips a remembered focus month', () => {
    writeNavFocus({ year: 2026, month: 12, label: 'December 2026' })
    expect(readNavFocus()).toEqual({
      year: 2026,
      month: 12,
      label: 'December 2026',
    })
  })

  it('ignores invalid stored months', () => {
    window.sessionStorage.setItem(
      'finance.nav.focus',
      JSON.stringify({ year: 2026, month: 13 }),
    )
    expect(readNavFocus()).toBeNull()
  })
})
