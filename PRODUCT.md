# Product

## Platform

web

## Users

Primary users are EU adults who do not budget today. They have low patience for finance UI. They sign in, often on a phone or desktop, to answer whether they are fine this week, then leave.

They are not looking for a dense accounting practice. Mid-month money questions should be answerable quickly. After the week check, the month workspace can hold a personal ledger: scheduled bills, everyday transactions, labels, category budgets, wealth, and goals.

## Product Purpose

FineFlow is a calm cashflow companion with a personal month ledger behind it. Home answers the week check. The month holds the supporting work.

Promise: know if you're fine this week, in under a minute.

Success means a useful week check with data that persists per signed-in account.

## Positioning

Manual cashflow clarity without bank login. Neighboring products that require Open Banking, merchant ranking, or a wallet-first home cannot truthfully claim the same week-check mechanism.

The month workspace may feel closer to a personal ledger: fast add, calendar, labels, category budgets, and file import. It stays a week-check product. It does not become a Spendee-style wallet app.

## Operating Context

People use the product after Google sign-in. The weekly ritual is: open Home, read the week pulse, check scheduled bills if needed, and leave.

Supporting work lives in the month workspace: scheduled bills, transactions, budgets, wealth, and goals. There is no overview page: Home answers that for the current month, and opening a month shows its transactions. Adding the next month carries scheduled items, bank balance, and spend caps forward. Transactions stay on the month they happened.

Local development runs the Vite client at `http://localhost:5173` and the GraphQL API at `http://localhost:4000/graphql`.

## Capabilities and Constraints

Confirmed now:
- Week pulse, scheduled bills ritual, one-off transactions, month and category spend caps, wealth buffer, and savings goals.
- Manual entry and file import only. No bank sync.
- Clerk Google sign-in. Each account sees only its own data.
- Platform is web, used on phone and desktop.
- EUR-first, with a currency setting for EUR, USD, GBP, and BRL.
- Current routes: `/`, `/privacy`, `/terms`, `/months`, `/months/:year/:month`, `/settings`. `/` is the FineFlow landing: one screen with the question "Am I fine this week?", Get started and Sign in, and an example money stream that shows what came in, what is left and what went out. It has no navbar and nothing to scroll to. Signed-in visitors see Open app instead. `/setup` currently redirects to `/months`. `/hilasystems-design-v1` is a separate design showcase for another company. It shares the hosting only and is not part of FineFlow.
- Transactions support income, expense, and log-only transfer. Transfers are added on the Transactions page only.
- Transactions can carry one optional label. Starter labels are Coffee, Lunch, Must Haves, and Wants. The person can add their own labels.
- The add form uses a date control limited to the open month. Add transaction in the top bar of every signed-in page opens a side panel, whose calendar reaches every added month, with Today and Yesterday as shortcuts. The entry is saved to the month of the chosen day.
- In that panel the description is optional; without one the entry takes its category’s name. Repeat is Never or Every month. Every month saves a scheduled bill, without a label, instead of a transaction.
- Settings can import transactions from a CSV or XLSX file after preview, and export a CSV of the signed-in account.
- Scheduled items are monthly. Paid or received is a ritual and does not change leftover.

Confirmed from the 21 Dec 2026 Spendee review:
- Keep the week-check formula: daily amount = month leftover / days left in the month. Change the copy so it names leftover, days left, and that cash is unused.
- If payday is in and no bills exist, do not show a spendable daily amount. Say the day is incomplete and make Add your first bill the first action.
- Cash is unused in the daily number. Wealth stays on the Wealth page: cash plus savings, money on hand, not leftover.
- Home hierarchy: week pulse first. It holds the leftover amount, a strip of the month's days, the daily amount and days to go, and the money stream. The next bill and the latest transaction follow; the bill says it is already counted, because leftover includes it. Your months stay in view after that, each with its name and what was left. A status line appears only when something needs saying: overspent, nothing left, nothing logged, an incomplete month, or a month that is not the current one. A month with leftover above zero shows no headline. An animated money stream shows money in splitting, in true proportion, into money out and what is left. The add button names the month it creates and sits with Your months. When a new month has begun but was not added, a banner at the top of Home offers it first. Incomplete months hide the daily amount and make Add your first bill the first action.
- One add path: amount first, category required, always-visible Add action. Every signed-in page has the same top bar with search and Add transaction. Its panel closes after saving. The Transactions page also keeps its own form, which stays open for the next spend.
- Keep log-only transfers on the Transactions page. Say on the form and the list that cash and leftover stay the same.
- Month and category spend caps sit beside the week check. Progress is spent versus cap. Caps do not change leftover or the daily amount.
- Keep the monthly paid / received ritual. Show unpaid or paid color even when the day is today. Scheduled bills shows this week first, then the month. Make calendar days clickable.
- Search in the top bar of every signed-in page: one field finds transactions, scheduled bills, and months across all months. It opens the month page that holds the result. The Transactions page keeps its own search within one month.
- Transactions page: search, This month, category filter, income-and-spend graph, and spend by category. Real date control comes with the add form.
- Categories are one fixed list for transactions, scheduled items, and budgets: 20 for expenses and 9 for income. Gifts, Reconciliation, and Other are in both. No custom categories. Names live in `en.json`.
- Add labels as a second tag on transactions.
- Phone Home can reach Scheduled bills and Transactions without opening a month first. Phone uses bottom navigation: Home, Scheduled, Transactions, and More. Add transaction takes the middle and Budgets is reached through More, which lists only the pages that are not in the bar, each with a live figure. The phone capsule hides when the page scrolls down and returns when the page scrolls up.
- Add CSV/XLSX import and CSV export. Import is file-based. It is not a bank connection.
- Settings: currency, appearance (light, dark, or system), and language.
- Clarify projected wealth so leftover is not read as extra cash already in hand.
- Clarify that each goal is compared with the full cash + savings balance.

Out of scope:
- Merchant spend ranking and counterparties.
- Wallets, bank accounts, and a wealth chart over 7D / 1M / 1Y / MAX.
- Bank connections and Open Banking.
- Wallet-first home.
- Recurrence cadences beyond monthly.
- Custom categories.
- Command palette.
- Passcode and hide amounts.
- First-run setup and legal pages in this pass.

Preserve for future design work:
- The week-check promise.
- The current flows: week pulse, scheduled bills, transactions, wealth, and goals.
- Manual entry. Never imply a bank connection.

Open:
- Accessibility standard. None is recorded yet.

## Brand Commitments

The product name is FineFlow. The "w" in the logo is a green wave that ends as a tick, and the tick alone is the icon. The line under it is: Money tracking that stays out of your way.

Visual direction from the 21 Dec 2026 review: a quieter dark theme, without Spendee's flashy premium styling. Signed-in screens follow that quiet dark system by default. Settings can switch appearance to light or system. Light keeps Soft Ledger paper and ink until a later light pass. `/` is the FineFlow landing: one screen with the question "Am I fine this week?", Get started and Sign in, and an example money stream that shows what came in, what is left and what went out. Privacy and Terms use the same dark panel without the stream. Do not treat leftover redesign artifacts as a locked brand.

## Evidence on Hand

- Live demo named in README: https://your-finance-tracker.pages.dev
- Product copy in `README.md` and `client/src/i18n/locales/en.json`
- No testimonials, customer counts, press, or case studies. Do not fabricate them.
- Privacy and terms pages describe what the app does today, for a service open to everyone. No lawyer has reviewed them. The contact email in `client/src/lib/legal.ts` is still empty and must be set before launch. Update them when stored data, providers or account deletion change.
- Do not claim bank sync. File import is not a bank connection.

## Product Principles

1. Answer the week check in under a minute, then let the person leave.
2. Keep supporting work one step away from the week check: scheduled bills, transactions, budgets, wealth, and goals.
3. Stay manual. File import is allowed. Never imply a bank connection.
4. Keep each signed-in account's data private.
5. Prefer plain money facts over dense finance methodology.
6. Borrow Spendee's add speed, calendar clarity, and always-visible primary action. Leave wallets, merchant ranking, and bank connect.
