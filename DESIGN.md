---
name: Pocket friend
description: Quiet dark cashflow companion with a personal month ledger
colors:
  void: "#121412"
  panel: "#1b1e1b"
  panel-raised: "#242824"
  line: "#343a34"
  ink: "#f4f1ea"
  muted: "#c8cec4"
  sand: "#c7bba6"
  paid: "#7d9a78"
  unpaid: "#c4a574"
  steel: "#8aa0b0"
  income: "#8fbf9a"
  expense: "#d0897c"
  danger: "#d0897c"
  paid-soft: "#243028"
  unpaid-soft: "#3a3428"
  on-accent: "#121412"
  light-paper: "#f7f6ef"
  light-ink: "#202a20"
  light-muted: "#526054"
  light-panel: "#ffffff"
  light-line: "#dbdfd3"
  light-brand: "#233b2b"
  light-paid: "#3a9b6e"
  light-unpaid: "#64461b"
  light-paid-soft: "#e9f1db"
  light-unpaid-soft: "#f4ead8"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, Figtree, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Plus Jakarta Sans, Figtree, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Plus Jakarta Sans, Figtree, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.25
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
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.25
  nav-narrow:
    fontFamily: "Figtree, Segoe UI, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 500
    lineHeight: 1.2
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
  capsule: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "28px"
components:
  button-primary:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.on-accent}"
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
  home-square:
    backgroundColor: "{colors.panel-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "16px"
---

# Design System: Pocket friend

## Overview

**Creative North Star: "Quiet dark ledger"**

The first screen is the week check, not a widget board. Surfaces are low-contrast charcoal. Type stays Figtree and Plus Jakarta Sans. Accent is sand, used sparingly. Paid and received use a muted sage-green. Unpaid uses a muted amber, never a neon warning.

Signed-in screens default to void `#121412`, sand `#c7bba6`, and lighter ink. Settings can switch appearance to light or system. Light keeps Soft Ledger paper and ink until a later light pass. `/` is the Pocket friend landing: a moving feature orbit, then a pinned scroll story. Legal pages can keep Soft Ledger.

Anti-references: Spendee premium rainbow, flashy orange, white page chrome in the dark appearance, wallet-first dashboards, category-budget rings as the home hero.

**Key Characteristics:**
- Week number is the largest type on Home.
- Flat tonal layers, 1px lines, no drop shadows.
- Dark is the designed signed-in default.
- Light appearance restores Soft Ledger paper and ink.

## Colors

Charcoal ground, warm ink, and sand as the signed-in action color. Steel blue marks unused cash and days already passed.

### Primary
- **Sand** (`#c7bba6`): Primary signed-in actions, current nav, and focus. Used sparingly.
- **On accent** (`#121412`): Text on sand.

### Neutral
- **Void** (`#121412`): Dark page ground.
- **Panel** (`#1b1e1b`): Week check, month cards, Settings panels.
- **Panel raised** (`#242824`): Home squares and raised controls.
- **Line** (`#343a34`): 1px separation.
- **Ink** (`#f4f1ea`): Body and amounts.
- **Muted** (`#c8cec4`): Supporting copy.

### Status
- **Paid** (`#7d9a78`): Paid or received marks, on paid-soft fills.
- **Unpaid** (`#c4a574`): Unpaid due days, on unpaid-soft fills. Also today’s slice on the month orbit.
- **Income** (`#8fbf9a`) and **expense** (`#d0897c`): Amount text, not large fills. Expense also marks a negative leftover or daily amount.
- **Steel** (`#8aa0b0`): Unused cash and days already passed on the month orbit. Light appearance uses `#3d5a6c`.

### Light appearance
- **Light paper** (`#f7f6ef`), **light ink** (`#202a20`), **light brand** (`#233b2b`): Soft Ledger until a later light pass.

### Named Rules
**The Quiet Ground Rule.** Dark appearance never uses a pure white page. White panels belong to light Soft Ledger only.

**The Sand Accent Rule.** Sand is the signed-in action color. Spendee's bright green Add button is not the brand.

## Typography

**Display Font:** Plus Jakarta Sans, Figtree, sans-serif
**Body Font:** Figtree, Segoe UI, sans-serif

Display and headlines use Plus Jakarta Sans. Body, labels, and controls use Figtree.

### Hierarchy
- **Display** (700, 28px below 360px / 34px phone / 40px desktop, line-height 1, tracking -0.03em): Home daily amount in the month orbit.
- **Landing name** (700, 23px phone / clamp 27–54px desktop, line-height 0.95, tracking -0.03em): Pocket friend on `/`.
- **Landing story** (700, clamp 38–74px, line-height 0.95, tracking -0.03em): Pinned chapter titles on `/`.
- **Headline** (700, 28px phone / 36px desktop): Page titles such as Settings and month headings.
- **Title** (700, 22px): Square values and More title.
- **Story body** (500, 18px): Landing chapter copy.
- **Body** (500, 15px): Supporting week-check copy.
- **Control** (500, 14px): Signed-in controls.
- **Caption** (500, 13px): Hints and square labels.
- **Nav** (500, 11px, 10px below 360px): Phone bottom navigation.
- **Label** (700, 11px, tracking 0.08em): Small tracked labels.

## Layout

Landing `/` opens on a void orbit of week check, easy add, scheduled bills, transactions, and leftover. The next section pins and reveals those five jobs one by one as the person scrolls. Home first viewport: compact week check with a month orbit and unused cash, then four squares for total wealth, cash flow, scheduled bills, and transactions. Add next month sits below the check. Desktop and tablet from 768px keep a labeled sidebar that can collapse to an icon rail. Phone Home uses the same four squares. Phone navigation is a floating capsule inset from the left, right, and bottom: Home, Scheduled, Transactions, Budgets, and More. Phone content pads above the capsule, including the safe area. On phone, the capsule slides away when the page scrolls down and returns when the page scrolls up.

The always-visible Add action lives at the top of every signed-in page. Currency lives in Settings. The account button sits at the bottom of the desktop sidebar and in the phone More screen.

Month cards use 18px gaps on phone and 22px on desktop. Home padding is 20px, then 36px from the large breakpoint.

## Elevation & Depth

Flat tonal layering. No drop shadows. Separation comes from panel against void and a 1px line.

**Shadow Vocabulary:** none.

**The Flat Ledger Rule.** Depth is tone and a 1px line, never a drop shadow.

## Shapes

Controls use 12px radius. Cards use 18px. Calendar day cells use 8px. The phone nav capsule, its selected fill, and the unused-cash bead are fully rounded. Status is a fill or a mark, not a pill stack. Touch targets stay at least 44px.

## Components

- **Week pulse:** leftover, days left in the month, daily amount, unused cash. A month orbit shows days already passed in steel, days left in sand, and today in unpaid amber, with the daily amount in the center. Today is a heavier slice with a gap on each side of the ring. Leftover sits under the daily amount on a raised well. Cash sits outside the circle as an unused steel bead. Negative leftover or daily amount uses expense red. The circle draws on load. Hover, focus, or a pressed cash or fact control brings that part of the orbit forward and thins the other slices, which stay at 3:1 on the panel. The cash bead and fact chips keep their visible names and expose the highlight as a pressed state. Reduced motion keeps that highlight and drops the 1px lift. Incomplete months show no spendable daily amount, and the remaining arc stays at 3:1 on the panel. The daily amount sits in the orbit center at 28px below 360px, 34px on phone, and 40px on desktop. Incomplete months put Add your first bill first, after the incomplete title, at a 44px minimum height. The header Add stays at the top of the page.
- **Home squares:** total wealth, cash flow leftover, scheduled bills, transactions. Raised panel, 18px radius, 132px minimum height on phone.
- **Add form:** amount focused first, then name, date, category, and optional label. Category required. Keep open clears amount, name, and label; date stays. Stay or Discard on a dirty close.
- **Scheduled calendar:** this week first, then a Monday-start month. Today can still show unpaid or paid. A day click shows that day's items. Phone week strip scrolls sideways. Add scheduled bill sits at the bottom of the page.
- **Transactions:** search, This month, and category filter. Search matches name, amount, category, and label. Income-and-spend graph beside spend by category. Day list below, with the label on the row when present. Add transaction sits at the bottom of the page. The chart is never named Cash flow.
- **Budgets:** this month’s cap remaining first when a month cap exists, then category cards with spent, cap, and left of cap. Quiet bars, not a dashboard of rings. Later caps stay rows. Add budget sits at the bottom of the page. A cap does not change leftover or the daily amount.
- **Settings:** currency, appearance (dark, light, or system), language (English in this pass), import, and export. Import names required columns, one example row, preview, and skippable failed rows. Copy says this is a file, not a bank connection. Export downloads a CSV of the signed-in account.
- **Nav:** labeled destinations on desktop and tablet, with Home as the `/months` name. Hover and keyboard focus magnify a sidebar icon and label a little, while the raised fill stays at rest size and sand paints the icon and label. The collapse control and the expanded account row use that same hover. Collapsed account hover scales the avatar on a transparent fill. Items sit 8px apart. The selected item keeps a raised fill on the row. Phone uses a floating capsule with icon-over-label items. The selected phone item sits in a soft rounded fill, with sand on the icon and label, and that fill slides between items. On phone, scrolling down hides the capsule and scrolling up brings it back. More opens every remaining page, account, and Settings. Current page is announced. More is a dialog.

## Do's and Don'ts

### Do:
- **Do** keep the week number honest in copy and layout.
- **Do** keep Add reachable from every signed-in screen.
- **Do** keep calendar status visible on today.
- **Do** keep dark surfaces quiet.
- **Do** default signed-in appearance to dark, with light and system available in Settings.

### Don't:
- **Don't** copy Spendee's wallet home, merchant ranking, or premium chrome.
- **Don't** use white pages in the dark appearance.
- **Don't** hide unpaid status behind today's highlight.
- **Don't** put Add next month above the week pulse.
- **Don't** imply a bank connection in import UI.
