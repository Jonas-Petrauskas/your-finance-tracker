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

---

## Production

| | |
|--|--|
| Frontend | https://your-finance-tracker.pages.dev |
| API | https://your-finance-tracker.onrender.com/graphql |

### Deploy (CD)

Hosting stays on **Cloudflare Pages** (client) + **Render** (API). GitHub Actions only runs **CI checks** — it does not deploy.

| Host | Branch | Build | Start / output |
|------|--------|-------|----------------|
| Cloudflare Pages | Production: `main` · Preview: `dev` | `pnpm install --frozen-lockfile && pnpm build:client` | Output dir: `client/dist`. Set `VITE_CLERK_PUBLISHABLE_KEY` + `VITE_GRAPHQL_URL`. |
| Render API | Production: `main` | `pnpm install --frozen-lockfile && pnpm db:generate` | Start: `pnpm start:server:deploy` (migrate with retries, then server). See [`render.yaml`](render.yaml). |

Workflow: develop on `dev` → open PR → merge to `main` to ship production (Pages + Render).

**Render env (required):** `DATABASE_URL`, `CLERK_SECRET_KEY`, `NODE_ENV=production`, `CORS_ORIGIN=https://your-finance-tracker.pages.dev`, `CLERK_AUTHORIZED_PARTIES=https://your-finance-tracker.pages.dev`.

**Neon tip:** keep `connect_timeout=30` on `DATABASE_URL`. Migrate runs on **start**, not build, so a sleeping free-tier DB can wake without failing the build.

After changing Render build/start commands in the dashboard to match the table (or syncing the Blueprint), push to `dev` and confirm a green deploy + `/graphql` responds.

## Repo

[github.com/Jonas-Petrauskas/your-finance-tracker](https://github.com/Jonas-Petrauskas/your-finance-tracker)

