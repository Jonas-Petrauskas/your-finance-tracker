# Personal money

A calm cashflow companion: sign in, set up once, and answer **“am I fine this week?”** in under a minute.

Built as a full-stack product demo (auth, hosted API, Neon DB)—not a UI mock.

**Live demo:** [your-finance-tracker.pages.dev](https://your-finance-tracker.pages.dev/)  
Sign in with Google → first-run setup → week pulse + bills checklist.  
(App routes like `/months` require auth.)

---

## What it does

- **Week pulse** — money left per day, unpaid bills, one clear next action
- **First-run setup** — payday, cash on hand, a few bills (no empty dead end)
- **Bills ritual** — checklist by due day; mark paid with a soft lift; simple add (name / amount / due)
- **Month plan** — income & expenses carry forward; overview, wealth buffer, goals
- **Per-user data** — Clerk Google sign-in; everything scoped to the signed-in account

Product direction: cashflow companion for people who bounce off dense finance apps—not a bank ledger or YNAB clone.

---

## Stack

| Layer | Choices |
|--------|---------|
| Client | Vite, React, TypeScript, Tailwind, Apollo Client, React Router, i18n, Clerk |
| Server | GraphQL Yoga, Prisma, Neon Postgres, Clerk JWT verify |
| Hosting | Cloudflare Pages (FE) · Render (API) · Neon (DB) |

Monorepo: `client/` + `server/` (pnpm workspaces).

---

## Engineering notes

Worth a look if you’re reviewing the code:

- Modular GraphQL schema on the server (auth → months → items → goals)
- Client hooks + GraphQL ops for month workspace, home pulse, first-run setup
- Feature flags for optional wealth/Kraken (`FEATURES.kraken` is **off**)
- i18n-ready copy; warm UI tokens shared across landing + app

---

## Local setup

1. Env files:

   - `server/.env` ← `DATABASE_URL`, `CLERK_SECRET_KEY`
   - `client/.env` ← `VITE_CLERK_PUBLISHABLE_KEY`  
     (optional locally: `VITE_GRAPHQL_URL` if the API isn’t on the default)

2. Install and run:

```bash
pnpm install
pnpm db:generate
pnpm db:migrate:deploy
pnpm dev
```

- App: http://localhost:5173  
- GraphQL: http://localhost:4000/graphql (`Authorization: Bearer <Clerk session JWT>`)

**Add next month** copies non-one-off items and bank balance from the latest month.

Feature flags: `client/src/lib/features.ts` and `server/src/features.ts` (keep in sync).

---

## Production

| | |
|--|--|
| Frontend | https://your-finance-tracker.pages.dev |
| API | https://your-finance-tracker.onrender.com/graphql |

## Repo

[github.com/Jonas-Petrauskas/your-finance-tracker](https://github.com/Jonas-Petrauskas/your-finance-tracker)
