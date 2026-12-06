export const SUPPORTED_CURRENCIES = [
  { value: 'EUR', label: 'EUR', symbol: '€' },
  { value: 'USD', label: 'USD', symbol: '$' },
  { value: 'GBP', label: 'GBP', symbol: '£' },
  { value: 'BRL', label: 'BRL', symbol: 'R$' },
] as const

export type SupportedCurrency = (typeof SUPPORTED_CURRENCIES)[number]['value']

export function isSupportedCurrency(code: string): code is SupportedCurrency {
  return SUPPORTED_CURRENCIES.some((currency) => currency.value === code)
}

export function currencySymbol(code: string): string {
  const match = SUPPORTED_CURRENCIES.find((currency) => currency.value === code)
  if (match) return match.symbol
  try {
    return (
      new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: code,
      })
        .formatToParts(0)
        .find((part) => part.type === 'currency')?.value ?? code
    )
  } catch {
    return code
  }
}
