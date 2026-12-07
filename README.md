# Personal money

A calm cashflow companion: sign in and answer **“am I fine this week?”** in under a minute.

Built as a full-stack product demo (auth, hosted API, Neon DB)—not a UI mock. Manual entry by design (no bank sync).

**Live demo:** [your-finance-tracker.pages.dev](https://your-finance-tracker.pages.dev/)  
Sign in with Google → week pulse + bills checklist.  
(App routes like `/months` require auth.)

---

## What it does

- **Week pulse** — money left per day, unpaid bills, one clear next action
- **Bills ritual** — checklist by due day; mark paid; simple add (name / amount / due)
- **Month plan** — income & expenses carry forward; overview, wealth buffer, goals
- **Per-user data** — Clerk Google sign-in; everything scoped to the signed-in account

**Coming next:** guided first-run setup (payday, cash on hand, first bills) so new users never land on an empty dead end.

Product direction: cashflow companion for people who bounce off dense finance apps—not a bank ledger or YNAB clone. Target: EU, English-first, ~€0.99/mo later.

---

## Stack

| Layer | Choices |
|--------|---------|
| Client | Vite, React, TypeScript, Tailwind, Apollo Client, React Router, i18n, Clerk |
| Server | GraphQL Yoga, Prisma, Neon Postgres, Clerk JWT (`authorizedParties`) |
| Hosting | Cloudflare Pages (FE) · Render (API) · Neon (DB) |
| Quality | GitHub Actions CI · Vitest (client + server) · branch protection on `dev` / `main` |

Monorepo: `client/` + `server/` (pnpm workspaces).

---

## Engineering notes

Worth a look if you’re reviewing the code:

- Modular GraphQL schema (auth → months → items → goals) with ownership checks
- Client hooks + GraphQL ops for month workspace and home pulse
- Unit tests around money/validators and week-pulse helpers (`pnpm test`)
- Production GraphQL: GraphiQL + introspection off; CORS + Clerk party allowlists

---

## Local setup

1. Env files (see also `server/.env.example`):

   - `server/.env` ← `DATABASE_URL` (prefer `sslmode=require&connect_timeout=30`), `CLERK_SECRET_KEY`  
     Optional locally: `CORS_ORIGIN`, `CLERK_AUTHORIZED_PARTIES`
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

**Checks (same as CI):**

```bash
pnpm check   # generate → typecheck → lint → test → client build
```

**Add next month** copies non-one-off items and bank balance from the latest month.

---

## Production & deploy

| | |
|--|--|
| Frontend | https://your-finance-tracker.pages.dev |
| API | https://your-finance-tracker.onrender.com/graphql |

### Branches

| Branch | Role |
|--------|------|
| `main` | **Production** — Cloudflare Pages live site + Render API |
| `dev` | **Development** — Cloudflare preview URL; integrate features here first |

Workflow: feature branch → PR (CI must pass) → merge to `dev` → PR/merge to `main` to ship production.

GitHub Actions runs **CI only** (typecheck, lint, tests, client build). It does **not** deploy. Pages and Render deploy from git.

### Host settings

| Host | Branch | Build | Start / output |
|------|--------|-------|----------------|
| Cloudflare Pages | Prod: `main` · Preview: `dev` | `pnpm install --frozen-lockfile && pnpm build:client` | Output: `client/dist`. Env: `VITE_CLERK_PUBLISHABLE_KEY`, `VITE_GRAPHQL_URL`. |
| Render API | Prod: `main` | `pnpm install --frozen-lockfile && pnpm db:generate` | Start: `pnpm start:server:deploy` (migrate with retries, then server). See [`render.yaml`](render.yaml). |

**Render env (required):** `DATABASE_URL`, `CLERK_SECRET_KEY`, `NODE_ENV=production`, `CORS_ORIGIN=https://your-finance-tracker.pages.dev`, `CLERK_AUTHORIZED_PARTIES=https://your-finance-tracker.pages.dev`.

**Neon tip:** keep `connect_timeout=30` on `DATABASE_URL`. Migrate runs on **start**, not build, so a sleeping free-tier DB can wake without failing the build.

---

## Repo

[github.com/Jonas-Petrauskas/your-finance-tracker](https://github.com/Jonas-Petrauskas/your-finance-tracker)
