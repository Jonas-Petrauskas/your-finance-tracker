# Month workspace

Scope: signed-in Scheduled bills, Transactions, Budgets, labels, import/export, and Settings. Home, the signed-in shell, and the add path stay as they are on this branch, except the add form gains labels and a real date control. Mode: Operate.
Audience: EU adults with low patience, phone or desktop, after the week check, doing supporting month work then leaving.
Job: finish the month surfaces that sit beside the week check, without changing leftover math.
Proof: daily amount stays leftover / days left. Cash stays unused in that number. Paid status does not change leftover. Transfers stay log-only; cash and leftover stay the same. Manual entry and file import only.
Direction: DESIGN.md quiet dark. Code-led. Locked layouts: Scheduled bills **Week and month** (`.impeccable/mocks/decision/week-and-month.html`); Transactions **Graph and categories** (`.impeccable/mocks/decision/graph-and-categories.html`); Budgets **Total then cards** (`.impeccable/mocks/decision/total-then-cards.html`). Phone comps: `.impeccable/mocks/decision/week-and-month-phone.html`, `.impeccable/mocks/decision/graph-and-categories-phone.html`, `.impeccable/mocks/decision/total-then-cards-phone.html`.
Constraints: no wallets, bank accounts, merchant ranking, or bank sync. Search on Transactions is in this pass because it was asked for after the week number was honest. Wealth chart 7D / 1M / 1Y / MAX stays out.
Status: confirmed 21 Dec 2026. Money-word copy clarified 21 Dec 2026. Phone layouts adapted 21 Dec 2026. Locked comps polished 21 Dec 2026. Scheduled bills Week and month built 21 Dec 2026. Transactions Graph and categories built 21 Dec 2026. Budgets Total then cards built 21 Dec 2026. Labels and the add-form date control built 21 Dec 2026. Import and export built 21 Dec 2026. Appearance and language built 21 Dec 2026. Remaining month surfaces wait. No direction contract in this step.

## Job and audience

The person has already answered the week check on Home. They open a month destination to see what is due, log spend, set caps, or change a setting. Success is a finished supporting task, then leave.

## Outcome and proof

- Scheduled bills: this week first, then the month calendar. A day click shows that day's items. Unpaid or paid stays visible on today. Header **Add** opens the transaction form. The bottom action is **Add scheduled bill**.
- Transactions: search, This month, category filter, this-month income-and-spend graph beside spend by category, day list, **Add transaction** at the bottom. Header **Add** opens the same transaction form. No cash, currency, or accounts picker. The chart is never named Cash flow. Home Cash flow stays leftover.
- Budgets: cap remaining first, then category cards with spent, cap, and left of cap, plus quiet bars. Header **Add** still logs a transaction. The bottom action is **Add budget**. A cap does not change leftover or the daily amount.
- Labels are a second tag on transactions. Starter labels: Coffee, Lunch, Must Haves, Wants. The person can add their own labels. Categories stay a short fixed list. No custom categories.
- Import is CSV/XLSX with preview. Export is CSV of the signed-in account. Both live in Settings. Copy never implies a bank connection.
- Settings: currency, appearance (light, dark, or system), language (English in this pass), import, and export. Currency stays out of the header.
- Wealth copy keeps leftover from reading as cash already in hand. Each goal is compared with full cash + savings.

## Money-word glossary

- **Leftover:** this month’s income minus expenses. Home Cash flow is leftover.
- **Daily amount:** leftover divided by days left in the month. Cash is unused in that number.
- **Cash + savings:** money on hand today. Not leftover.
- **Cap:** a spend limit for this month. Say “left of cap” or “over cap.” Never call cap remaining leftover.
- **Income and spend:** the Transactions chart of money in and money out by day. Not Cash flow.
- **Paid / received:** a ritual. Leftover and the daily amount stay the same.
- **Transfer:** log only. Cash and leftover stay the same, on the form and on the list.

Locked strings:
- Budgets hint: “A cap is a spend limit for this month. It does not change leftover or the daily amount.”
- Budgets hero: “Left of this month’s cap.” Supporting line: “Spent €X of this month’s €Y cap.”
- Transactions chart: “Income and spend · This month.”
- Paid and received banners: “Leftover and the daily amount stay the same.”
- Transfer list: “Log only. Cash and leftover stay the same.”
- Wealth projected title: “If this month finishes as planned.” Hint: “Cash + savings today, plus leftover. Leftover is not cash already in hand.”
- Goals hero: “Cash + savings.” Hint: “Each goal is compared with cash + savings. Leftover is not included.”

## Selected direction

Quiet dark from DESIGN.md. No world workshop. Signed-in screens keep void, panel, sand, Figtree, and Plus Jakarta Sans. Landing can keep Soft Ledger until a later pass.

## Scope and boundaries

In: calendar click-through, transactions graph/search/filters, budgets persistence, labels, import/export, appearance, language, wealth and goals copy.
Untouched: Home week check and four squares; sidebar, bottom nav, More; header Add always logs a transaction; amount-first keep-open add form except labels and a real date control.
Anti-goals: Spendee wallet home, cash/currency pickers on Transactions, category rings as the budget hero, bank-connect language, merchant ranking, command palette.

## Controls a builder must not invent

Header **Add**, on every signed-in page, opens the transaction form: Income, Expenses, or Transfer. It does not add a scheduled bill or a budget.

Scheduled bills bottom: **Add scheduled bill**. Opens the scheduled-item form. Heading adds that duplicate this go away.

Transactions bottom: **Add transaction**. Opens the same transaction form as header Add.

Budgets bottom: **Add budget**. Opens the budget form. Empty Budgets uses this as the first action.

Add transaction field order: amount first, then name, date, category, optional label. Date is a real date control limited to the open month, default today when the month is current. Keep-open clears amount, name, and label; date stays. Category stays required. Stay or Discard on a dirty close stays.

Add scheduled bill: name, amount, income or expense, category, due day. Monthly only.

Add budget: month cap and/or one category cap. Amount required and positive. One cap per category. Edit and delete an existing cap from the Budgets page.

Labels: optional on the add form. Show on the transaction row. The person can pick a starter label or type a new one.

Search on Transactions: name, amount, category, and label. Clear control. Empty result says no transactions match. No command palette.

This month: period control defaulting to the open month. Reset returns to This month.

Import preview: name the required columns, show one example row, keep the file on the page when a row fails, and say this is a file, not a bank connection. Failed rows name the problem and stay skippable.

Export: CSV download of the signed-in account. No email claim.

## States and ranges

Empty scheduled month, empty transactions, no budgets yet, import preview errors, over-cap categories, incomplete month still has no spendable daily amount on Home. Typical month has a handful of bills, tens of transactions, and a few category caps. Loading and API errors keep the existing QueryStatus behavior.

## Interaction and layout

Desktop sketches are the first-viewport arrangement. Phone keeps the same order and rethinks the layout for a 390px thumb context. Tablet from 768px keeps the labeled sidebar and may keep the desktop splits.

Phone:
- No sidebar. Bottom nav stays Home, Scheduled bills, Transactions, Budgets, More.
- Header Add stays at the top, beside the brand.
- Surface action sits above the bottom nav, full width, 48px: Add scheduled bill, Add transaction, or Add budget. Content scrolls above that button. The button is never hidden behind the nav.
- Scheduled bills: week strip scrolls sideways instead of squeezing seven cards. Month calendar stays a 7-column grid with 44px day buttons and Mon–Sun labels. Selected-day list stacks under the calendar.
- Transactions: search is full width. This month and All Categories sit on the next row. Graph stacks above category totals. Day list follows.
- Budgets: cap remaining first. Category cards stack one per row. Later caps stay rows under the cards.
- Touch targets stay at least 44px. Week-strip swipe scrolls the strip; a vertical swipe still scrolls the page.

## Constraints and open decisions

Web, phone and desktop. Copy in `en.json`. GraphQL documents in `operations.ts`. Leftover math stays in `server/src/modules/months/summary.ts`. Exact expanded category names stay a short list. Language is English in this pass. Money-word copy is locked in the glossary above. Build waits. No direction contract in this step.
