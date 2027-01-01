---
name: FineFlow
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
  add: "#3fd98a"
  add-hover: "#67e6a5"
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
  capsule: "28px"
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
  home-tile:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "18px 20px"
---

# Design System: FineFlow

## Overview

**Creative North Star: "Quiet dark ledger"**

The first screen is the week check, not a widget board. Surfaces are low-contrast charcoal. Type stays Figtree and Plus Jakarta Sans. Accent is sand, used sparingly. Paid and received use a muted sage-green. Unpaid uses a muted amber, never a neon warning.

Signed-in screens default to void `#121412`, sand `#c7bba6`, and lighter ink. Settings can switch appearance to light or system. Light keeps Soft Ledger paper and ink until a later light pass. `/` is the FineFlow landing: one dark screen with the money stream inside a rounded panel, whatever the appearance setting. Privacy and Terms use the same dark panel, without the stream: a 640px reading column, left aligned.

Anti-references: Spendee premium rainbow, flashy orange, white page chrome in the dark appearance, wallet-first dashboards, category-budget rings as the home hero.

**Key Characteristics:**
- Week number is the largest type on Home.
- Flat tonal layers, 1px lines, no drop shadows.
- Dark is the designed signed-in default.
- Light appearance restores Soft Ledger paper and ink.

## Colors

Charcoal ground, warm ink, and sand as the signed-in action color. Add transaction in the top bar is the one bright green. Income marks money in. Expense marks money out on the week stream. The add panel has a mild glow in the same sense.

### Primary
- **Sand** (`#c7bba6`): Primary signed-in actions, current nav, and focus. Used sparingly.
- **Add green** (`#3fd98a`, hover `#67e6a5`): The Add transaction button in the top bar, in dark and light, the Add button of the panel it opens, the main button on the landing page, and the logo wave. On light pages the wave uses the darker `#1c9e5b` (`--flow`). Nothing else.
- **On accent** (`#121412`): Text on sand and on add green.

### Neutral
- **Void** (`#121412`): Dark page ground.
- **Panel** (`#1b1e1b`): Week check, Home tiles, the month list, Settings panels.
- **Panel raised** (`#242824`): Raised controls and selected fills.
- **Line** (`#343a34`): 1px separation.
- **Ink** (`#f4f1ea`): Body and amounts.
- **Muted** (`#c8cec4`): Supporting copy.

### Status
- **Paid** (`#7d9a78`): Paid or received marks, on paid-soft fills.
- **Unpaid** (`#c4a574`): Unpaid due days, on unpaid-soft fills.
- **Income** (`#8fbf9a`) and **expense** (`#d0897c`): Amount text, not large fills. Expense also marks a negative leftover or daily amount.

### Light appearance
- **Light paper** (`#f7f6ef`), **light ink** (`#202a20`), **light brand** (`#233b2b`): Soft Ledger until a later light pass.

### Named Rules
**The Quiet Ground Rule.** Dark appearance never uses a pure white page. White panels belong to light Soft Ledger only.

**The Sand Accent Rule.** Sand is the signed-in action color. Add green belongs to one button per screen: Add transaction in the top bar, Add in the panel that covers it, and Get started (or Open app) on the landing page. The logo wave is the only other green mark. Never use it for status, income, or a second button. Income stays sage.

## Typography

**Display Font:** Plus Jakarta Sans, Figtree, sans-serif
**Body Font:** Figtree, Segoe UI, sans-serif

Display and headlines use Plus Jakarta Sans. Body, labels, and controls use Figtree.

### Hierarchy
- **Display** (700, 46px phone / 44px tablet / 48px desktop; 38px below 360px; amounts over 11 characters use 34px below 1024px and 28px below 360px; line-height 1.1, tracking -0.03em): Home leftover amount.
- **Landing question** (700, clamp 40–52px on two lines on phone / clamp 52–96px on one line from 768px, line-height 1.04, tracking -0.04em): "Am I fine this week?" on `/`.
- **Headline** (700, 28px phone / 36px desktop): Page titles such as Settings and month headings.
- **Title** (700, 22px): Square values and More title.
- **Body** (500, 15px): Supporting week-check copy.
- **Control** (500, 14px): Signed-in controls.
- **Caption** (500, 13px): Hints and square labels.
- **Nav** (500, 11px, 10px below 360px): Phone bottom navigation.
- **Label** (700, 11px, tracking 0.08em): Small tracked labels.

## Layout

Landing `/` is one screen without a navbar. A rounded panel (32px, 28px on phone) on `#0e100e` holds everything, centered: logo, question, one line of text, buttons, stream, then Privacy and Terms. On phone the buttons sit under the stream, full width. The stream runs left to right and its strands part around three made-up amounts: In, Left and Out, in whole euros. The amounts count up from zero once as the stream reaches them. Pointing at an amount lights its part of the stream, and the strands bend away from the mouse. With reduced motion the stream stands still and the amounts show at once.

The logo is the name with a green wave as its "w". The tick, taken from the end of that wave, stands in for it in the collapsed sidebar, the loading screen and the browser tab.

Home answers the week check first: leftover, month strip and daily amount, then the money stream, which always runs left to right with Money in and Money out under its ends. Two tiles follow, Next bill and Latest transaction, then Your months. On phone the week check has no card: it sits on the page and the stream runs edge to edge, 104px high. From 768px it is a card with the amount left and the stream right. The months are one panel under the tiles, with the add button beside the heading: one 56px row per month, newest first, name left and amount right. It shows 10 rows, and Show all opens the rest. Desktop and tablet from 768px keep a labeled sidebar that can collapse to an icon rail. Until the person chooses, it starts collapsed below 1024px. Phone navigation is a floating capsule inset from the left, right, and bottom: Home, Scheduled, the add button, Transactions, and More. Phone content pads above the capsule, including the safe area. On phone, the capsule slides away when the page scrolls down and returns when the page scrolls up.

Every signed-in page has the same sticky top bar in one row: page name, search (at most 440px, centered), and Add transaction at the right. A 1px line appears under it once the page scrolls. On phone the bar holds the title and a search icon, and the add button is a 54px green rounded square in the middle of the bottom bar, in line with the other items. It stays when the bar slides away. Budgets is reached through More to make that room. Search keeps its place from page to page; when an open sidebar leaves little room on tablet, the add button shows only its plus. Month pages name the month in a 20px heading under the bar. Currency lives in Settings. The account button sits at the bottom of the desktop sidebar and in the phone More screen.

Home sections use 24px gaps. Tiles sit 8px apart, 12px from 768px. Home padding is 20px, then 36px from 768px.

## Elevation & Depth

Flat tonal layering. No drop shadows. Separation comes from panel against void and a 1px line.

**Shadow Vocabulary:** none.

**The Flat Ledger Rule.** Depth is tone and a 1px line, never a drop shadow.

## Shapes

Controls use 12px radius. Cards use 18px. Calendar day cells use 8px. The phone bar has a 28px radius; its selected fill and add button have 20px. Status is a fill or a mark, not a pill stack. Touch targets stay at least 44px.

## Components

- **Week pulse:** money in, money out, and leftover. A fine month shows no status line; overspent, zero, empty, incomplete and other months show one across the top. The leftover amount always stays on one line, then a month strip: one bar per day, with past days in line color, today tallest in ink and the days ahead in sand (expense red when overspent), and the first and last date below from 768px. Under a 1px line, the daily amount and days to go are two 20px figures with 13px captions. When overspent, a short note replaces the daily amount. Incomplete and other months show no strip or figures. The money stream is fine fibers and particles: money in starts sage, then splits into sand for what is left and coral for money out. Widths match the amounts; a part that exists never drops below 2% of the stream. Coral rests quieter than sand. When overspent, the part with no income behind it joins at the split as a faint coral edge. Money in and Money out sit under the ends of the stream, and stack, left-aligned, when the stream is 240px wide or less. They are buttons without a border: hover, keyboard focus, or a tap gives them a raised fill and brightens and speeds up that stream. Money out fades what is left; money in lights everything. This light is the one exception to flat surfaces. Negative leftover uses expense red. The stream flows slowly; reduced motion holds a still frame. Without WebGL a flat drawing shows the same split. Incomplete months show no daily amount. Incomplete months put Add your first bill first, after the incomplete title, at a 44px minimum height. Add transaction stays in the top bar.
- **Home search:** finds transactions, scheduled bills, and months across every month, by name, amount, category, and label. A month name narrows the results. Results open in a panel under the field, grouped, four per group with Show all; on phone they fill the screen. Before typing, it lists the three latest transactions. A copied bill is listed once. `/` opens it, arrow keys move through results, Enter opens the first, Escape closes. A result opens its month page.
- **Home tiles:** Next bill and Latest transaction, side by side under the week check. Panel fill, 14px radius on phone and 18px from 768px. Each shows a label, a name of at most two lines, a hint and an amount: under the text on phone, at the right from 768px. The bill hint says "Due Dec 28, already counted", or "Was due" once the day has passed, because leftover already includes it. With nothing to show, the tile falls back to the scheduled count or "No spends yet". Hover and keyboard focus grow the text a little, turn the name sand and slide in a sand arrow at the top right. A press shrinks the tile slightly. Reduced motion keeps the color and arrow without movement.
- **Your months:** month name and what was left, expense red below zero. The current month says "This month" because the week check already shows its numbers. The whole row opens the month on Transactions; Delete sits in the "…" menu. The add button names the month it creates, such as Add January.
- **Month start banner:** when a new month has begun but was not added, a sand-bordered panel at the top of Home says so and holds the only add button, filled in sand.
- **Add panel (every signed-in page):** opened by the top bar or the phone add button, on the month that is open. Slides in from the right at 440px and full height; below 768px it slides up from the bottom, leaves 20px of the page above, and closes when its top is pulled down. In takes 500ms, out 300ms; reduced motion skips the slide. Close and a round Income or Expenses switch stay on top, Add stays at the bottom, and the middle scrolls. A mild glow falls from the top: green for income, red for expenses, cross-fading in 450ms and paler in light. Two slightly see-through cards follow. The first holds the amount at 44px, focused first, then Category, Date, and Repeat as 56px rows with the value at the right. Each row opens a menu under it: 312px wide, full width on phone, opaque, and always inside the panel. Category is a searchable list, or four icons to a row on phone. Date is a Monday-start month with Today and Yesterday chips. The second card holds a 96px description box and round label chips, both marked Optional; a monthly entry shows where it is saved instead of labels. Add is quiet until there is an amount, then green; pressed early, it says so under the amount. Add saves and closes. Escape closes an open menu first. Closing with unsaved input asks Stay or Discard. Round chips are for this panel only.
- **Category icons:** a line icon in its own color on a soft round fill of that color, darker in light. The colors only identify a category and are used in the add panel only. The pages in the phone More sheet use the same round icons.
- **Add and edit form (Transactions page):** amount focused first, then name, date, category, and optional label. Category required. Keep open clears amount, name, and label; date stays. Stay or Discard on a dirty close.
- **Scheduled calendar:** this week first, then a Monday-start month. Today can still show unpaid or paid. A day click shows that day's items. Phone week strip scrolls sideways. Add scheduled bill sits at the bottom of the page.
- **Transactions:** search, This month, and category filter. Search matches name, amount, category, and label. Income-and-spend graph beside spend by category. Day list below, with the label on the row when present. Add transaction sits at the bottom of the page. The chart is never named Cash flow.
- **Budgets:** this month’s cap remaining first when a month cap exists, then category cards with spent, cap, and left of cap. Quiet bars, not a dashboard of rings. Later caps stay rows. Add budget sits at the bottom of the page. A cap does not change leftover or the daily amount.
- **Settings:** currency, appearance (dark, light, or system), language (English in this pass), import, and export. Import names required columns, one example row, preview, and skippable failed rows. Copy says this is a file, not a bank connection. Export downloads a CSV of the signed-in account.
- **Nav:** labeled destinations on desktop and tablet, with Home as the `/months` name. Hover and keyboard focus magnify a sidebar icon and label a little, while the raised fill stays at rest size and sand paints the icon and label. The collapse control and the expanded account row use that same hover. Collapsed account hover scales the avatar on a transparent fill. Items sit 8px apart. The selected item keeps a raised fill on the row. Phone uses a floating bar with icon-over-label items; the green add button sits in its middle, and the page fades out behind it. The selected phone item sits in a soft rounded fill, with ink on the icon and label, and that fill slides between items. On phone, scrolling down hides the bar and scrolling up brings it back. Current page is announced. Phone and sidebar share one set of 1.8px line icons.
- **More (phone):** a sheet that slides up like the add panel, only as tall as its content, with a mild sand glow. It lists only what is not in the bar: Budgets, Wealth, Goals, and Settings as 68px rows, each with a round icon and one short line, such as what is left of the month cap. Account has its own card, and the whole row opens it. Close, Escape, a tap outside, or pulling the top down closes it.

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
- **Don't** put the add-month button above the week pulse, unless a new month has begun and was not added yet.
- **Don't** imply a bank connection in import UI.
