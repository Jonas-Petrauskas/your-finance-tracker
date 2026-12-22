---
version: 1
slug: "src-pages-homepage-tsx"
primary_target: "src/pages/HomePage.tsx"
related_targets: ["src/pages/MonthPage.tsx"]
---

# Home week check

Scope: signed-in Home at `/months`, plus the signed-in shell that carries it. Mode: Operate.
Audience: EU adults with low patience, phone or desktop, answering whether this week is fine, then leaving.
Job: honest week check in under a minute.
Proof: leftover, days left in the month, daily amount = leftover / days left, cash labeled unused. Incomplete months hide the daily amount.
Constraints: manual entry; paid status does not change leftover; transfers are log-only; no bank connection.
Direction: DESIGN.md quiet dark, lighter text. Home is a compact week check, then four squares: Total wealth, Cash flow, Scheduled bills, Transactions, on desktop and phone.
Open: Budgets stay a month destination. Appearance and language live in Settings.

## Direction contract

THESIS: Home answers the week check, then opens four money squares. It refuses a widget-board home and a spendable number on an incomplete month.

OWN-WORLD: Charcoal void and panels, lighter warm ink, sand primary actions, sage paid, muted amber unpaid. Flat tonal layers, 1px lines, no drop shadows, no white page.

STORY: The person reads leftover, days left, and the daily amount, sees cash marked unused, then opens wealth, cash flow, scheduled bills, or transactions.

FIRST VIEWPORT: Labeled sidebar on desktop. Compact week check first: a month orbit with the daily amount as the largest type, leftover in the circle, and unused cash outside it. Then a 2x2 of Total wealth, Cash flow, Scheduled bills, Transactions. Add stays in the header. Add next month sits below the check. Phone uses the same check and four squares.

FORM: Ledger doors, corrected to four squares, third dealt structure. seed:eac21282163f90d0

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
