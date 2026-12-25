# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Pocket friend: a manual-entry cashflow tracker whose Home page answers "am I fine this week?". pnpm workspace with `client/` (Vite, React, Tailwind 4, Apollo, Clerk) and `server/` (GraphQL Yoga, Prisma, Neon Postgres).

## Commands

Run from the repo root with pnpm.

```bash
pnpm dev                  # server (:4000/graphql) + client (:5173, proxies /graphql)
pnpm check                # what CI runs: db:generate, typecheck, lint, test, client build
pnpm typecheck
pnpm lint                 # oxlint, client only
pnpm test                 # vitest, server then client

# Single test file / single test
pnpm --filter client exec vitest run src/lib/homePulse.test.ts
pnpm --filter server exec vitest run src/modules/months/summary.test.ts -t "name"

pnpm db:generate          # needed after install and after schema changes
pnpm db:migrate           # create and apply a dev migration
pnpm db:migrate:deploy    # apply existing migrations
```

Env files: `server/.env` (`DATABASE_URL`, `CLERK_SECRET_KEY`; see `server/.env.example`) and `client/.env` (`VITE_CLERK_PUBLISHABLE_KEY`, optional `VITE_GRAPHQL_URL`).

Vitest only picks up `src/**/*.test.ts`, not `.test.tsx`. Existing tests cover pure helpers and validators, not components or resolvers.

## Architecture

### Server

- Each domain lives in `server/src/modules/<name>/` as `typeDefs.ts`, `resolvers.ts` and `validators.ts`. Modules are registered by hand in `graphql/typeDefs.ts` and `graphql/resolvers.ts`.
- Root `Query` and `Mutation` fields are declared in `graphql/operations.ts`, not in the modules. A new operation needs both that entry and a module resolver.
- `auth.ts` verifies the Clerk JWT and upserts the `User` on each authenticated request. A failed verification gives `user: null` rather than an error, so every resolver must call `requireUser(ctx)`.
- Write order: `requireUser`, ownership check from `modules/authz.ts`, validate, Prisma write.
- The Prisma client is generated into `server/src/generated/prisma` (gitignored). Import from there, not `@prisma/client`.
- Server imports use `.js` extensions (NodeNext).
- Every schema change needs a new migration. Never edit applied ones.

### Client

- `pages/` compose; `components/<Area>/sections/` each render one block; `components/<Area>/shared/` holds that area's chrome; `components/ui/` stays generic; `hooks/` own queries, mutations and form state; `lib/` holds pure helpers.
- All GraphQL documents are in `graphql/operations.ts`. There is no codegen: shapes in `lib/types.ts` are hand-written and must be kept in step with the server schema.
- `ApolloAuthBridge` passes Clerk's `getToken` to the Apollo auth link in `lib/apollo.ts`.
- `/months` is Home. `/months/:year/:month` is one page whose tabs (scheduled, transactions, budgets, wealth, goals) come from `?tab=`, with transactions as the default; see `lib/monthTab.ts`. `useMonthWorkspace` is its central hook.
- After a write, refetch Home and the open month with `homeAndMonthRefetch` in `lib/apolloRefetch.ts`.
- User-facing copy goes in `i18n/locales/en.json`.
- Show mutation errors in the form or `QueryStatus`.

### Money model

- Amounts are integer cents. `billingDay` and `occurredOn` are day-of-month integers, not dates; the owning `Month` supplies year and month. Clamp billing days with `clampBillingDay` for short months.
- Leftover = active scheduled items plus transactions, income minus expense. It is computed only in `server/src/modules/months/summary.ts`.
- Daily amount = leftover / days left in the month, computed on the client (`lib/runway.ts`, `lib/homePulse.ts`). It is hidden when a month has income but no bills.
- Paid status, cash balance, transfers and budget caps never change leftover.
- Creating the next month copies scheduled items (reset to unpaid), balances and caps, but not transactions.

## Product constraints

- Entry is manual or by CSV/XLSX file import. Never add or imply a bank connection.
- Out of scope: wallets, bank accounts, merchant ranking, custom categories, recurrence other than monthly.
- Scheduled bills and Transactions must be reachable on both phone (bottom nav, More screen) and desktop (sidebar).
- Signed-in UI is quiet dark by default; light appearance and legal pages use the older "Soft Ledger" palette.

`PRODUCT.md` owns scope and money rules, `DESIGN.md` owns visual tokens and layout, `docs/CODE-STRUCTURE.md` owns file-splitting rules. Read them when the task touches those areas. When behavior or visuals change, update `PRODUCT.md`, `DESIGN.md` and `README.md` in the same change. Leave historical notes, critiques and old briefs alone.

## Gotchas

- TypeScript must never emit into `client/src`. Vite resolves extensionless imports to `.js` before `.ts`/`.tsx`, so a stray compiled `Foo.js` silently shadows `Foo.tsx` in dev, build and tests. If edits seem to have no effect, look for untracked `.js` files there.
- PRs target `dev`. Render deploys the API from `main` and runs migrations on start (`render.yaml`); the client is on Cloudflare Pages.
- Do not commit unless asked.
