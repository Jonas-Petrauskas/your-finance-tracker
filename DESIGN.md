---
name: Finance Tracker
description: Quiet dark cashflow companion with a personal month ledger
colors:
  void: "#121412"
  panel: "#1b1e1b"
  panel-raised: "#242824"
  line: "#343a34"
  ink: "#f4f1ea"
  muted: "#c8cec4"
  sand: "#c7bba6"
  sage: "#8fa387"
  paid: "#7d9a78"
  unpaid: "#c4a574"
  income: "#8fbf9a"
  expense: "#d0897c"
  danger: "#d0897c"
  light-paper: "#f7f6ef"
  light-ink: "#202a20"
  light-brand: "#233b2b"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, Figtree, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Plus Jakarta Sans, Figtree, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Figtree, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.4
  body-lg:
    fontFamily: "Figtree, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.4
  title:
    fontFamily: "Plus Jakarta Sans, Figtree, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.25
  control:
    fontFamily: "Figtree, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.35
  caption:
    fontFamily: "Figtree, Segoe UI, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
  nav:
    fontFamily: "Figtree, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.25
  label:
    fontFamily: "Figtree, Segoe UI, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "18px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "28px"
components:
  button-primary:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.void}"
    rounded: "{rounded.md}"
    padding: "11px 13px"
  button-secondary:
    backgroundColor: "{colors.panel-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "11px 13px"
  pulse-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design

This file locks the quiet dark signed-in system after the 21 Dec 2026 Spendee review. Signed-in screens use void `#121412`, sand `#c7bba6`, and lighter ink. Landing and legal pages can keep Soft Ledger paper `#f7f6ef` until a later pass. Soft Ledger values stay in `light-paper`, `light-ink`, and `light-brand`.

## Overview

Quiet dark ledger. The first screen is the week check, not a widget board. Surfaces are low-contrast charcoal. Type stays Figtree and Plus Jakarta Sans. Accent is sand, used sparingly. Sage marks paid or received. Unpaid uses a muted amber, never a neon warning.

Anti-references: Spendee premium rainbow, flashy orange, white page chrome, wallet-first dashboards, category-budget rings as the home hero.

Appearance setting: dark, light, or system. Dark is the designed default. Light keeps Soft Ledger paper and ink until a later light pass.

## Colors

Dark ground is `void`. Cards sit on `panel` and `panel-raised`. Body text is `ink`. Secondary text is `muted`. Primary actions use `sand` on `void`. Paid and received use `paid`. Unpaid due days use `unpaid`. Income and expense amounts may use `income` and `expense` as text, not as large fills.

Do not use pure white page backgrounds in the dark appearance. Do not use Spendee's bright green Add button as the brand.

## Typography

Display and headlines use Plus Jakarta Sans. Body, labels, and controls use Figtree. The week number is the largest type on Home. Labels stay small, tracked, and secondary. Signed-in controls use 14px, captions 13px, and phone nav 11–12px. More uses a 22px title and 16px destination labels.

## Layout

Home first viewport: compact week check, unused cash, then four squares for total wealth, cash flow, scheduled bills, and transactions. Add next month sits below the check. Desktop and tablet keep a labeled sidebar that can collapse to an icon rail. Phone Home uses the same four squares. Phone navigation is a bottom bar: Home, Scheduled bills, Transactions, Budgets, and More.

The always-visible Add action lives at the top of every signed-in page. Currency lives in Settings. The account button sits at the bottom of the desktop sidebar and in the phone More screen.

## Elevation & Depth

Flat tonal layering. No drop shadows. Separation comes from `panel` against `void` and a 1px `line`.

## Shapes

Controls use `md` radius. Cards use `lg`. Calendar day cells stay compact. Status is a fill or a mark, not a pill stack.

## Components

- Week pulse: leftover, days left in the month, daily amount, unused cash. Incomplete months show no spendable daily amount.
- Home squares: total wealth, cash flow leftover, scheduled bills, transactions.
- Add form: amount focused first, then name, date, category, and optional label. Category required. Keep open clears amount, name, and label; date stays. Stay or Discard on a dirty close.
- Scheduled calendar: this week first, then a Monday-start month. Today can still show unpaid or paid. A day click shows that day's items. Phone week strip scrolls sideways. Add scheduled bill sits at the bottom of the page.
- Transactions: search, This month, and category filter. Search matches name, amount, category, and label. Income-and-spend graph beside spend by category. Day list below, with the label on the row when present. Add transaction sits at the bottom of the page. The chart is never named Cash flow.
- Budgets: this month’s cap remaining first when a month cap exists, then category cards with spent, cap, and left of cap. Quiet bars, not a dashboard of rings. Later caps stay rows. Add budget sits at the bottom of the page. A cap does not change leftover or the daily amount.
- Settings import: required columns, one example row, preview, and skippable failed rows. Copy says this is a file, not a bank connection. Export downloads a CSV of the signed-in account.
- Nav: labeled destinations on desktop and tablet, with Home as the `/months` name. Phone uses bottom navigation. More opens every remaining page, account, and Settings. Current page is announced. More is a dialog.

## Do's and Don'ts

Do:
- Keep the week number honest in copy and layout.
- Keep Add reachable from every signed-in screen.
- Keep calendar status visible on today.
- Keep dark surfaces quiet.

Don't:
- Copy Spendee's wallet home, merchant ranking, or premium chrome.
- Use white pages in the dark appearance.
- Hide unpaid status behind today's highlight.
- Put Add next month above the week pulse.
- Imply a bank connection in import UI.
