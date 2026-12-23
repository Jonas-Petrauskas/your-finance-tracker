# Implementation plan

This plan turns the 21 Dec 2026 Spendee review into build order. Product truth is `PRODUCT.md`. Visual direction is `DESIGN.md`. Comparison notes are `docs/SPENDEE-COMPARISON.md`.

Do not start UI rebuilds before the week number is honest. Do not add bank connections, wallets, or merchant ranking.

## Step 0. Documents

Status: done in this pass.

- Update `PRODUCT.md`
- Write `DESIGN.md`
- Write `docs/SPENDEE-COMPARISON.md`
- Write this plan

## Step 1. Code rules

Status: done in this pass.

- `docs/CODE-STRUCTURE.md`
- `.cursor/rules/code-structure.mdc`
- `.cursor/rules/product-truth.mdc`
- `.cursor/rules/client-ui.mdc`
- `.cursor/rules/server-modules.mdc`

No product behavior changes in this step.

## Step 2. Honest week check

Goal: Home tells the truth in under a minute.

- Keep daily amount = month leftover / days left in the month.
- Rewrite pulse copy to name leftover, days left, and that cash is unused.
- Remove the “next 7 days, after upcoming bills” line unless the formula changes.
- If payday is in and no bills exist, hide the spendable daily amount, say the day is incomplete, and make Add your first bill the first action.
- Cash is unused in the daily number. Wealth stays on the Wealth page.
- Paid status still does not change leftover.

Done when Home copy matches the formula on a complete month, and an incomplete month cannot look spendable.

## Step 3. Home hierarchy and phone reach

- Put the week check first. Then two squares: scheduled bills and transactions. Move Add next month below the check.
- Incomplete months hide the daily amount and make Add your first bill the first action.
- Phone Home can open Scheduled bills and Transactions without opening a month first.
- Phone uses bottom navigation: Home, Scheduled, Transactions, Budgets, and More. The phone capsule hides on scroll down and returns on scroll up.

Done when a phone user can go from Home to Transactions in one tap, and the first Home screen is the week check plus scheduled bills and transactions.

## Step 4. One add path

- Replace Spent today and the 2-step Transactions form with one add path.
- Amount focused first. Category required. Keep open for the next spend.
- Always-visible Add action on signed-in screens.
- Dirty close asks Stay or Discard.
- Log-only transfer stays. Form and list both say cash and leftover stay the same.

Done when logging coffee takes amount, category, save, and the next spend can start immediately.

## Step 5. Scheduled calendar

Status: done in this pass.

- Keep monthly recurrence and the paid / received ritual.
- Today still shows unpaid or paid color.
- This week first, then the month calendar.
- Clicking a day shows that day's items.
- Add scheduled bill sits at the bottom of the page. Header Add still logs a transaction.

Done when a bill due today is visibly unpaid until marked paid, and a day click lists that day's items.

## Step 6. Transactions page

Status: done in this pass. Search includes label. The add form uses a real date control.

- Search, This month, and category filter.
- Income-and-spend graph beside spend by category.
- Day list.
- Add transaction sits at the bottom. Header Add still logs a transaction.
- Search matches name, amount, category, and label.
- The add form uses a date control limited to the open month.

Done when the Transactions page can answer what was spent this month and in which categories.

## Step 7. Categories and labels

Status: done in this pass.

- Expand categories a bit toward Spendee. Keep a short list. No custom categories.
- Starter labels can include Coffee, Lunch, Must Haves, Wants, plus the person's own labels.
- The add path stores a real category.
- Labels show on the transaction row. The add form can pick a starter label or type a new one.

Done when Coffee is not saved as Other unless the person chose Other.

## Step 8. Budgets

Status: done in this pass.

- Add a monthly total budget and per-category budgets.
- Progress is spent versus cap for the month.
- Budgets do not change the week-check formula.
- Add budget sits at the bottom. Header Add still logs a transaction.

Done when a category cap can be set and the Transactions or Budgets surface shows spent versus cap.

## Step 9. Import and export

Status: done in this pass.

- CSV/XLSX import with preview before save.
- CSV export of the signed-in account's data.
- Copy must not imply a bank connection.

Done when a file can be previewed and imported, and a CSV can be exported, with no bank-connect claim.

## Step 10. Appearance and language

Status: done in this pass.

- Ship the quiet dark system in `DESIGN.md`.
- Settings: currency, appearance (light, dark, system), language.
- Light appearance can keep Soft Ledger until a later light pass.

Done when a signed-in person can switch appearance and language, and the default signed-in UI follows the quiet dark system.

## Step 11. Wealth and goals copy

- Projected wealth copy must not read leftover as cash already in hand.
- Goals copy must say each goal is compared with the full cash + savings balance.

Done when those two surfaces cannot be misread as extra money.

## Later, not this pass

- Search and command palette
- First-run setup
- Landing rewrite
- Legal pages
- Recurrence beyond monthly
- Custom categories
- Passcode and hide amounts

## Verify each step

- `pnpm check`
- Browser-check the signed-in Home, Scheduled bills, and Transactions flows on phone and desktop
- Do not commit unless asked
