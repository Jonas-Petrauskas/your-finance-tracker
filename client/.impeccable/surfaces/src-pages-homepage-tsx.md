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
Proof: money in, money out, leftover in the center, daily amount = leftover / days left on a small line with days left. Incomplete months hide the daily amount.
Constraints: manual entry; paid status does not change leftover; transfers are log-only; no bank connection.
Direction: DESIGN.md quiet dark, lighter text. Home is a compact week check, then two squares: Scheduled bills, Transactions, on desktop and phone.
Open: Budgets stay a month destination. Appearance and language live in Settings.

## Direction contract

THESIS: Home answers the week check, then opens scheduled bills and transactions. It refuses a widget-board home and a spendable number on an incomplete month.

OWN-WORLD: Charcoal void and panels, lighter warm ink, sand primary actions, sage paid, muted amber unpaid. Flat tonal layers, 1px lines, no drop shadows, no white page.

STORY: The person reads money in, money out, and leftover, then the daily amount and days left, then opens scheduled bills or transactions.

FIRST VIEWPORT: Labeled sidebar on desktop. Compact week check first: a spend orbit with leftover as the largest type and left under it, plus Money in, Money out, and What is left beside it. A small line names left per day and days left. Then Scheduled bills and Transactions. Add stays in the header. Add next month sits below the check. Phone uses the same check and two squares.

FORM: Ledger doors, corrected to four squares, third dealt structure. seed:eac21282163f90d0

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
