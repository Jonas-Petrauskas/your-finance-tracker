# Code structure

These rules apply when writing new files and when refactoring. The always-on Cursor rules already hold the day-to-day jobs. Open this file when splitting files or changing repo layout. `PRODUCT.md` owns product truth. `DESIGN.md` owns visual direction. Open those files only when a money rule, scope, visual token, or page layout direction is in question.

## One job per file

A file does one job. If a file starts doing a second job, split it.

| Place | Job |
| --- | --- |
| `client/src/pages/` | Route screens. Compose sections, hooks, and modals. |
| `client/src/components/<Area>/sections/` | One visible block of a page. |
| `client/src/components/<Area>/shared/` | Chrome reused by that area: nav, headers, rows. |
| `client/src/components/ui/` | Generic controls: modal, form fields, menus. |
| `client/src/hooks/` | Data loading, form state, and mutations. |
| `client/src/lib/` | Pure helpers: money, dates, tabs, pulse math. |
| `client/src/graphql/` | Client operations and fragments. |
| `client/src/showcase/<name>/` | Standalone design showcase, separate from FineFlow. |
| `server/src/modules/<name>/` | One domain: `typeDefs`, `resolvers`, `validators`. |
| `server/src/modules/authz.ts` | Ownership checks. |
| `server/src/lib/` | Shared server helpers. |

## Pages compose

Pages wire hooks, sections, and modals. They do not own leftover math, GraphQL field lists, or form validation.

A page may stay longer than 200 lines when the length is composition. Split when the page starts rendering a section's internals or holding mutation details.

Each page is its own file for the browser too. Register it in `client/src/pages/lazyPages.ts` and import it from there, never from the page file, or it goes back into the main bundle.

## Showcase pages

A showcase is a design piece for another company, not part of FineFlow. It has its own HTML file in `client/`, listed in `build.rolldownOptions.input` in `client/vite.config.ts`, and the file name is its web path: `client/hilasystems-design-v1.html` is served at `/hilasystems-design-v1`. Its code lives in `client/src/showcase/<name>/`. It does not load React, Clerk, Apollo or `index.css`, and it keeps its copy in its HTML file, not in `en.json`. Mark it as a concept, keep `noindex`, and never send or store what visitors type. Do not link to it from FineFlow.

## Smart and dumb components

Every component is one or the other. Never both.

- **Smart** components connect. They call data hooks, hold feature state, and pass plain props down. They render other components, not detailed markup.
- **Dumb** components draw. They get plain props and callbacks. They do not query, mutate, read app state, or work out totals, dates, or statuses. Formatting a value with a `lib/` helper is fine. Local state for display only, such as an expanded list, is fine.
- Put focus, keyboard, and scroll behavior in a hook, such as `useSearchBox` or `useBodyScrollLock`.
- Turn data into rows and labels in `lib/`, with a test.

Look in `components/ui/` before writing a control. If a second place needs the same markup, move it to `components/ui/` and name it for what it is, not for the page that used it first. `SearchBox`, `SearchResults`, `PageTopBar`, and `AddButton` are examples: `HomeSearch` and `HomeTopBar` only connect them to Home.

## Extract when the job splits

Extract a form when a page owns field state. Extract a hook when a page owns query or mutation flow. Extract a helper when the same money, date, or tab rule is used twice.

Keep a section in one file while it still has one visible job. Split when a section grows a second job, such as calendar plus list plus empty state plus form.

## Client rules

- Put user-facing copy in `client/src/i18n/locales/en.json`.
- Keep GraphQL documents in `client/src/graphql/operations.ts`.
- Keep shared TypeScript shapes in `client/src/lib/types.ts`.
- After a write, refetch Home and the open month through the existing refetch helpers.
- Show mutation errors in the form or `QueryStatus`. Do not swallow them.

## Server rules

- Check the signed-in user, then ownership, then validate, then write.
- Keep leftover math in `server/src/modules/months/summary.ts`.
- Keep input checks in the module `validators.ts` file, with a unit test beside it.
- Add a Prisma migration for every schema change. Do not edit applied migration history.

## Product constraints in code

- Leftover includes scheduled income and expenses plus income and expense transactions. Transfers do not change leftover.
- Paid status does not change leftover.
- Cash is manual and unused in the week number.
- Never add bank-connect UI or copy. File import is not a bank connection.
- Do not print secrets.

## Docs

When behavior or visuals change, update `PRODUCT.md`, `DESIGN.md`, and `README.md` in the same change. Do not update historical notes, critiques, or old briefs. Do not leave Plan or Bills language in docs after those surfaces are gone.
