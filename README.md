# FineFlow

Money tracking that stays out of your way. Sign in and answer **“am I fine this week?”** in under a minute.

Built as a full-stack product demo (auth, hosted API, Neon DB)—not a UI mock. Manual entry by design (no bank sync).

**Live demo:** [your-finance-tracker.pages.dev](https://your-finance-tracker.pages.dev/)  
Sign in with Google → week check, then scheduled bills and transactions.  
(App routes like `/months` require auth.)

---

## What it does

- **Week check** — the leftover amount, a strip of the month’s days, the daily amount and days to go, a money stream, then the next bill and the latest transaction. A status line appears only when something needs attention. The flowing stream of light shows money in splitting into money out and what is left, with widths that match the amounts. Hover, focus, or tap Money in or Money out to light that stream
- **Home search** — find transactions, scheduled bills, and months across every month by name, amount, category, or label. Press `/` on desktop
- **Your months** — every month with what was left, under the week check: one row per month, the newest 10 first and the rest behind Show all. The add button names the next month, and a banner offers it when a new month has begun
- **Navigation** — desktop sidebar that collapses to an icon rail; phone floating capsule with Home, Scheduled, Transactions, and More. On phone the capsule hides on scroll down and returns on scroll up. Currency lives in Settings. Every page has a top bar with its name, search, and a green Add transaction button, which on phone sits in the middle of the capsule and stays while scrolling (Budgets, Wealth, Goals, Settings, and the account are in More, a sheet that slides up)
- **Scheduled bills** — this week first, then a Monday-start month calendar; a day click lists that day’s items; mark paid; add / edit / turn off
- **Transactions** — search, This month, and category filter; income-and-spend graph beside spend by category; day list; add at the bottom. Search matches name, amount, category, and label. The add form uses a date in the open month and an optional label. Add transaction in the top bar opens a panel on every page that slides in from the right, or up from the bottom on phone, for income and expenses: pick a category, any day in an added month, and whether it repeats every month (saved as a scheduled bill). Description and label are optional there. Scheduled items carry forward; transactions stay on their month
- **Budgets** — this month’s cap first when set, then category caps with spent and left of cap. Caps do not change leftover or the daily amount
- **Import and export** — Settings can preview a CSV or XLSX transaction file and import selected rows. Export downloads a CSV of the signed-in account. File import is not a bank connection
- **Settings** — currency, appearance (dark, light, or system), and language. Dark is the signed-in default. Light keeps Soft Ledger. Language is English in this pass
- **Per-user data** — Clerk Google sign-in; everything scoped to the signed-in account

Product direction: cashflow companion for people who bounce off dense finance apps—not a bank ledger or YNAB clone.

---

## Stack

| Layer | Choices |
|--------|---------|
| Client | Vite, React, TypeScript, Tailwind, Apollo Client, React Router, i18n, Clerk |
| Server | GraphQL Yoga, Prisma, Neon Postgres, Clerk JWT |
| Hosting | Cloudflare Pages (FE) · Render (API) · Neon (DB) |

Monorepo: `client/` + `server/` (pnpm workspaces). CI runs typecheck, lint, tests, and a client build on PRs.

---

## Engineering notes

Worth a look if you’re reviewing the code:

- Modular GraphQL schema (auth → months → items → budgets → labels → account files → goals) with ownership checks
- Client hooks + GraphQL ops for month workspace and home pulse
- Unit tests around money/validators and week-pulse helpers (`pnpm test`)

---

## Local setup

1. Env files:

   - `server/.env` ← `DATABASE_URL`, `CLERK_SECRET_KEY` (see `server/.env.example`)
   - `client/.env` ← `VITE_CLERK_PUBLISHABLE_KEY`  
     Optional: `VITE_GRAPHQL_URL` if the API isn’t on the default

2. Install and run:

```bash
pnpm install
pnpm db:generate
pnpm db:migrate:deploy
pnpm dev
```

- App: http://localhost:5173  
- GraphQL: http://localhost:4000/graphql (`Authorization: Bearer <Clerk session JWT>`)

```bash
pnpm check   # typecheck, lint, test, client build
```

**Adding the next month** copies scheduled bills, bank balance, and spend caps from the latest month. Transactions are not copied.

---

## Production

| | |
|--|--|
| Frontend | https://your-finance-tracker.pages.dev |
| API | https://your-finance-tracker.onrender.com/graphql |

---

## Repo

[github.com/Jonas-Petrauskas/your-finance-tracker](https://github.com/Jonas-Petrauskas/your-finance-tracker)
