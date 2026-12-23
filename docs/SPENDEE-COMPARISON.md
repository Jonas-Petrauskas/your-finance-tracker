# Spendee comparison

Signed-in walkthrough of [app.spendee.com](https://app.spendee.com) on 21 Dec 2026, compared with Pocket friend on `redesign`. The Spendee account was empty, so money flows were inspected from forms, empty states, and settings. Nothing was saved on Spendee.

Product decisions from that review live in `PRODUCT.md`. Visual direction lives in `DESIGN.md`. Build order lives in `docs/IMPLEMENTATION-PLAN.md`.

## Jobs

| Product | Job |
| --- | --- |
| Pocket friend | Am I fine this week? Then a personal month ledger if needed. |
| Spendee | How are my wallets and budgets doing? |

## Out of scope from Spendee

- Merchant spend ranking and counterparties
- Wallets, bank accounts, and a wealth chart over 7D / 1M / 1Y / MAX
- Bank connections
- Wallet-first home
- Full 27-category taxonomy
- Recurrence beyond monthly
- Search and command palette in this pass

## How Spendee works

Spendee is a dark wallet app. You keep accounts, log or import money movements, then read dashboards, budgets, and a scheduled calendar. Home is a widget board: total wealth, cash flow, expenses, income, scheduled month, and recent transactions. Filters sit above the board: category set and period.

### Navigation

| Place | What it does |
| --- | --- |
| Home | Editable dashboard of wealth, cash flow, spend, income, scheduled, recent activity |
| Transactions | Search, date, account, category, extra filters, sort, import, cash-flow chart, inline add |
| Accounts | Wallets and bank accounts, wealth chart over 7D / 1M / 1Y / MAX |
| Budgets | Monthly total budget plus per-category budgets and a progress bar |
| Scheduled | Month calendar of recurring transactions, templates, tax-deadline toggle |
| Counterparties | Merchant spend ranking. Premium gate on this free account |
| Settings | Wallets, bank accounts, categories, labels, currency, language, appearance, passcode, import/export |

### Money model

| Object | Behavior |
| --- | --- |
| Wallet / account | Cash wallet exists by default. Manual wallets have name, color, initial balance, currency. Bank connect is optional and premium-positioned. |
| Transaction | Income, expense, or transfer. Amount, currency, category, wallet, date, repeat, description, labels, photo. |
| Transfer | Moves money from one account to another. Direction can be swapped. This changes wallet balances. |
| Recurring | Same add form with Repeat: daily, workdays, weekly, 2/4 weeks, monthly, 2/3/6 months, yearly. |
| Budget | A spend cap for the month or a category. Progress is spent vs cap. |
| Labels | Coffee, Lunch, Must Haves, Vacation, Wants, plus custom labels. |
| Categories | Editable name, color, icon. Expenses and income are separate lists. Reconciliation is excluded from overview. |

Add Transaction is always in the header, shortcut `N`. The form starts on Expenses, amount focused. Keep open stays on. Closing a dirty form asks Stay or Discard. Import accepts CSV or XLSX with a preview. Export emails a CSV.

## How Pocket friend works now

Home answers the week check. The month holds overview, scheduled bills, transactions, wealth, and goals. Manual entry only.

| Surface | Current behavior |
| --- | --- |
| Home `/months` | Week check with money in, money out, leftover, daily amount, and days left, then scheduled bills and transactions, month list with in, out, left, cash |
| Overview | Money in, money out, leftover, last-month compare, cash + savings |
| Scheduled bills | This week first, then a Monday-start month calendar; a day click lists that day’s items; paid / received toggle; add recurring income or bill |
| Transactions | Search, This month, category filter, income-and-spend graph, spend by category, day list, add at the bottom |
| Wealth | Manual cash and savings, projected buffer = cash + leftover |
| Goals | Targets compared with cash + savings |
| Landing | Still talks about a monthly plan. Example pulse uses $42 while the app is EUR |

Week number today: daily amount = month leftover / days left in the month. Home shows money in, money out, and leftover, with the daily amount on a small line. Cash is unused in the daily number. Incomplete months hide the daily amount. Paid status does not change leftover.

## Feature comparison

| Need | Spendee | Pocket friend now | Decision |
| --- | --- | --- | --- |
| Primary question | How are my wallets and budgets doing? | Am I fine this week? | Keep the week check. Let the month feel closer to a personal ledger. |
| Add spend | Header action, amount first, category, keep open | Spent today on Home, or a 2-step Transactions form | One add path: amount first, category required, keep open, always-visible Add |
| Scheduled money | Recurring transactions, many cadences | Monthly scheduled bills and payday, paid ritual | Keep monthly paid ritual. Show this week first, then the month. Show status on today. Make days clickable. |
| Transfers | Real account-to-account movement | Log only. Cash and leftover stay the same | Keep log-only. Say so on the form and the list. |
| Balances | Wallet balances update from transactions | Cash is typed in and ignored by leftover | Show cash on Home as unused in the daily number. |
| Budgets | Total and category spend caps | Month cap and category caps with spent versus cap | Keep caps beside the week check. They do not change leftover or the daily amount. |
| Bank sync / import | Bank connect, CSV/XLSX import | CSV/XLSX import with preview, CSV export | Stay without bank sync. File import is not a bank connection. |
| Search and filters | Command palette, transaction search, period filters | None | Later, after the week number is honest. |
| Phone nav | App sections always reachable | Phone uses bottom navigation | Home, Scheduled, Transactions, Budgets, and More. The capsule hides on scroll down and returns on scroll up. |
| Categories | Full Spendee lists, custom, colors, icons | Short fixed lists | Expand a bit. No custom categories. |
| Labels | Second tag on transactions | Optional label on the add form and row. Starters: Coffee, Lunch, Must Haves, Wants. | Done. |
| Merchant ranking | Premium counterparties | None | Out of scope. |
| Wallets chart | 7D / 1M / 1Y / MAX | Manual cash and savings | Out of scope. |
| Appearance | Light, dark, system | Quiet dark default, plus light and system | Done. Light keeps Soft Ledger. |
| Language | Language setting | English, persisted | Done for English in this pass. |

## What to fix, in order

1. Make the week number honest. Keep the formula. Fix the copy. Incomplete months show no spendable daily amount. Show unused cash.
2. Home hierarchy: pulse first, Add next month below, correct next action, phone paths to Scheduled and Transactions.
3. One fast add path with category, labels, and keep open.
4. Scheduled calendar: today status and clickable days.
5. Transactions: search, This month, category filter, income-and-spend graph, spend by category. Done, including label search.
6. Expand categories a bit. Add labels. Done: starter labels, custom labels, date control on the add form.
7. Category and total budgets. Done: month cap and category caps with spent versus cap.
8. CSV/XLSX import and CSV export, with no bank-connect language. Done: Settings preview, skippable failed rows, account CSV download.
9. Quiet dark appearance, plus light, system, and language settings. Done: Settings persists appearance and English.
10. Wealth and goals copy.

Search waits until the week number is honest. Landing, setup, and legal stay out of this pass.
