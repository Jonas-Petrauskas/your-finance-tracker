const STORAGE_KEY = 'finance.nav.focus'

export type NavFocus = {
  year: number
  month: number
}

export function readNavFocus(): NavFocus | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<NavFocus>
    if (
      typeof parsed.year !== 'number' ||
      typeof parsed.month !== 'number' ||
      parsed.month < 1 ||
      parsed.month > 12
    ) {
      return null
    }
    return { year: parsed.year, month: parsed.month }
  } catch {
    return null
  }
}

export function writeNavFocus(focus: NavFocus) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(focus))
  } catch {
    // Ignore storage failures; nav still works for this visit.
  }
}

export function clearNavFocus() {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage failures.
  }
}
