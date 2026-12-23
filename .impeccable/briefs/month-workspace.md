# Month workspace

Scope: signed-in Scheduled bills, Transactions, Budgets, labels, import/export, Settings, wealth, and goals.
Job: finish supporting month work, then leave. Leftover math stays the same.
Proof: daily amount stays leftover / days left. Cash stays unused. Paid status does not change leftover. Transfers stay log-only. Manual entry and file import only.

## Surfaces

- Scheduled bills: this week first, then a Monday-start month. A day click shows that day's items. Unpaid or paid stays visible on today. Bottom action: Add scheduled bill.
- Transactions: search, This month, category filter, income-and-spend graph beside spend by category, day list, Add transaction at the bottom. The chart is never named Cash flow.
- Budgets: cap remaining first when a month cap exists, then category cards. A cap does not change leftover or the daily amount.
- Settings: currency, appearance, language, import, and export. Import is a file, not a bank connection.
- Wealth: cash + savings. Leftover is not cash already in hand.
- Goals: each goal is compared with cash + savings.

## Locked copy

- Budgets hint: “A cap is a spend limit for this month. It does not change leftover or the daily amount.”
- Transactions chart: “Income and spend · This month.”
- Paid and received banners: “Leftover and the daily amount stay the same.”
- Transfer list: “Log only. Cash and leftover stay the same.”
- Wealth projected hint: “Cash + savings today, plus leftover. Leftover is not cash already in hand.”
- Goals hint: “Each goal is compared with cash + savings. Leftover is not included.”
