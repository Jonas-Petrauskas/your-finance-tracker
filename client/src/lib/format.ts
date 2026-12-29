import i18n from '../i18n'

/** Creating a formatter is slow, so reuse one when formatting many amounts. */
export function moneyFormatter(currency: string) {
  const format = new Intl.NumberFormat(i18n.language, {
    style: 'currency',
    currency,
  })
  return (amountCents: number) => format.format(amountCents / 100)
}

export function formatMoney(amountCents: number, currency: string): string {
  return moneyFormatter(currency)(amountCents)
}

/** Whole units without cents, for display type such as the landing page. */
export function formatWholeMoney(amountCents: number, currency: string): string {
  return new Intl.NumberFormat(i18n.language, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amountCents / 100)
}

export function currencySymbol(currency: string, locale: string): string {
  try {
    const parts = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
    }).formatToParts(0)
    return parts.find((part) => part.type === 'currency')?.value ?? ''
  } catch {
    return ''
  }
}

/** Parse a decimal money string into positive integer cents. */
export function amountToCents(value: string): number | null {
  const normalized = value.trim().replace(',', '.')
  if (!normalized) return null
  const parsed = Number(normalized)
  if (!Number.isFinite(parsed) || parsed <= 0) return null
  return Math.round(parsed * 100)
}

/** Parse a non-negative money string (e.g. bank balance) into cents. */
export function balanceToCents(value: string): number | null {
  const normalized = value.trim().replace(',', '.')
  if (!normalized) return null
  const parsed = Number(normalized)
  if (!Number.isFinite(parsed) || parsed < 0) return null
  return Math.round(parsed * 100)
}

export function centsToInput(amountCents: number): string {
  return (amountCents / 100).toFixed(2)
}

export function graphqlErrorMessage(error: unknown, fallback: string): string {
  if (!error || typeof error !== 'object') return fallback
  const graphQLErrors = (
    error as { graphQLErrors?: Array<{ message?: string }> }
  ).graphQLErrors
  if (graphQLErrors?.length && graphQLErrors[0]?.message) {
    return graphQLErrors[0].message
  }
  const message = (error as { message?: string }).message
  return message || fallback
}
