import { validateYearMonth } from '../../lib/dates.js'
import { validateBankBalance } from '../../lib/money.js'

export { validateYearMonth }

export function validateMonthBalances(
  bankBalanceCents: number,
  savingsCents: number,
) {
  return {
    bankBalanceCents: validateBankBalance(bankBalanceCents),
    savingsCents: validateBankBalance(savingsCents),
  }
}
