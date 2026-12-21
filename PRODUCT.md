# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are EU adults who do not budget today. They have low patience for finance UI. They sign in, often on a phone or desktop, to answer whether they are fine this week, then leave.

They are not looking for a dense accounting practice. Mid-month money questions should be answerable quickly.

## Product Purpose

Finance Tracker is a calm cashflow companion. It helps someone see money left for the week, unpaid bills coming due, and one clear next action after sign-in.

Promise: know if you're fine this week, in under a minute.

Success means a useful week check with data that persists per signed-in account.

## Positioning

Manual cashflow clarity without bank login. Neighboring products that require Open Banking, dense zero-based methodology, or a full bank ledger cannot truthfully claim the same week-check mechanism.

## Operating Context

People use the product after Google sign-in. The weekly ritual is: open Home, read the week pulse, check scheduled bills if needed, and leave.

Supporting work lives in the month workspace: overview, scheduled bills, transactions, wealth, and goals. Adding the next month carries scheduled items and bank balance forward. Transactions stay on the month they happened.

Local development runs the Vite client at `http://localhost:5173` and the GraphQL API at `http://localhost:4000/graphql`.

## Capabilities and Constraints

Confirmed:
- Week pulse, scheduled bills ritual, one-off transactions, wealth buffer, and savings goals.
- Manual entry only. No bank sync.
- Clerk Google sign-in. Each account sees only its own data.
- Platform is web, used on phone and desktop.
- EUR-first, with a currency setting for EUR, USD, GBP, and BRL.
- Current routes: `/`, `/privacy`, `/terms`, `/months`, `/months/:year/:month`. `/setup` currently redirects to `/months`.

Preserve for future design work:
- The week-check promise.
- The current flows: week pulse, scheduled bills, transactions, wealth, and goals.

Open:
- Binding product name. The UI currently says Finance Tracker; the document title says Personal money; the README title says Personal money.
- Accessibility standard. None is recorded yet.

## Brand Commitments

No binding visual identity was confirmed in init. Current UI copy uses Finance Tracker. Do not treat leftover redesign artifacts as a locked brand.

## Evidence on Hand

- Live demo named in README: https://your-finance-tracker.pages.dev
- Product copy in `README.md` and `client/src/i18n/locales/en.json`
- No testimonials, customer counts, press, or case studies. Do not fabricate them.
- Privacy and terms pages are prototype placeholders, not published legal policy.
- Do not claim bank sync. The product does not connect to a bank.

## Product Principles

1. Answer the week check in under a minute, then let the person leave.
2. Keep supporting work one step away from the week check: scheduled bills, transactions, wealth, and goals.
3. Stay manual. Never imply a bank connection.
4. Keep each signed-in account's data private.
5. Prefer plain money facts over dense finance methodology.
