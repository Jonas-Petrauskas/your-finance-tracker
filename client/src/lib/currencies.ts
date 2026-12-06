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
