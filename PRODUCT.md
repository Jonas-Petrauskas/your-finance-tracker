# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are EU adults who do not budget today. They bounce off heavy finance apps and expensive subscriptions. Their job is to answer “am I fine this week?” quickly—enough clarity to spend or hold back—without adopting a full accounting practice.

## Product Purpose

Finance Tracker is a calm cashflow companion. It helps someone see money left for the week, unpaid bills coming due, and one clear next action after sign-in. Success means a useful week check in under a minute, with data that persists per signed-in account.

## Positioning

Manual cashflow clarity without bank login noise. Neighboring products that require Open Banking, dense zero-based methodology, or high monthly fees cannot truthfully claim the same “two-minute week check, no bank sync” mechanism.

## Operating Context

Used as a personal web app after Google sign-in: home week pulse, bills ritual by due day, month plan (income/expenses that carry forward), overview, wealth balances, and goals. Evaluated on phone and desktop browsers. Live demo at your-finance-tracker.pages.dev; API at your-finance-tracker.onrender.com.

## Capabilities and Constraints

**Confirmed now**
- Web SPA + GraphQL API + Neon Postgres; Clerk Google sign-in; per-user scoped data
- Week pulse, bills checklist, month plan, wealth, goals
- Manual entry only (no bank sync / Open Banking in current product)
- EU English-first product direction; EUR as primary currency assumption

**Explicitly later / undecided**
- Guided first-run setup (payday, cash on hand, first bills)—planned next product slice
- Settings, self-serve account deletion, reminders, exports
- Monetization (target interest ~€0.99/mo; not live)
- Broader auth options beyond Google/Clerk, Open Banking, household sharing, extra languages—in scope later, not current commitments

## Brand Commitments

- Product name for now: **Finance Tracker** (landing / in-app brand mark). README “Personal money” is descriptive, not a second brand to promote.
- Voice: calm, plain, non-shaming; not a bank, ledger, or YNAB clone.
- Existing mark/assets under `client/src/assets/` (e.g. `brand-mark.svg`).

## Evidence on Hand

- Live hosted demo (Cloudflare Pages + Render + Neon), not a UI mock
- Repo: github.com/Jonas-Petrauskas/your-finance-tracker
- Do not fabricate testimonials, customer quotes, or performance benchmarks

## Product Principles

1. Answer the week question first—everything else supports that ritual.
2. Prefer manual calm over automated complexity until the user asks for more.
3. Never invent bank connections or financial-advisor claims the product does not provide.
4. Keep activation honest: empty dead ends are product bugs, not user failure.
5. Preserve per-user privacy and ownership of money data in every surface.
