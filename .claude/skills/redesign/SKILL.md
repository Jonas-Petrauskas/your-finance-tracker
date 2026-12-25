---
name: redesign
description: Redesign one component or section of the client. Researches real products in Screenrove, publishes three rendered options to choose from, and implements only the chosen one.
argument-hint: "@Component.tsx [what bothers you, or the direction to try]"
disable-model-invocation: true
---

# Redesign

Request: $ARGUMENTS

Work through the phases in order. Phases 1 to 3 must not change anything in the repo. Phase 4 starts only after the user has chosen an option.

## 1. Understand the current design

- The target is the file named in the request, or the code selected in the editor. If there is neither, ask which component and stop.
- Keep to one component or section. If the request covers a whole page, propose an order and start with the first section.
- Read the component, its parent, its hooks, its styles in `client/src/index.css`, and its strings in `client/src/i18n/locales/en.json`.
- Read `DESIGN.md`, and the parts of `PRODUCT.md` that cover this surface.
- List what must survive: every piece of data shown, every action, and the loading, empty, error, incomplete and negative-amount states that apply.
- Signed-in screens are behind Clerk. If there is no screenshot of the current screen and the code does not make its look clear, ask for one. Never ask for credentials.

## 2. Research

- Use the Screenrove MCP: `search_screens`, covering `platform=mobile` as well as desktop. Pick 3 to 5 screens that solve the same problem.
- Look at them at full size with `get_screen_image`, or `build_recipe` without a `style` so this project's design system stays in charge. Thumbnails and notes are not enough.
- Send only general descriptions to Screenrove: no personal details, real amounts or project name.
- Take structure, hierarchy and interaction ideas. Never copy a reference's words, logo or branding.
- If Screenrove is unavailable, say so and ask whether to continue without references.

## 3. Show the options

Build one self-contained HTML page showing the current design, then options A, B and C.

- **A and B** stay inside `DESIGN.md`. They must differ in layout or hierarchy, not just colour or spacing.
- **C** is bolder and may break visual rules in `DESIGN.md`. State which ones. It may not break product scope or money rules.
- If the request sets a direction, follow it instead of this split.
- Show each option at 390px and 1280px wide, in dark appearance.
- Include the most important non-default state, such as empty or overspent.
- Use the project's real tokens and fonts, and the same invented sample data in every option. Never use the user's real financial data, including amounts seen in a screenshot.
- Make the main hover, focus and tap behaviour work where it matters to the choice.
- Under each option, add one line on what it improves, one on what it costs, and the references used (product, screen id, capture date).

Write the page in the session scratchpad, not the repo. Check it in a browser if one is available; otherwise say it was not visually checked. Publish it as a private artifact, following the artifact server's `guide`. If publishing is unavailable, give the full local file path.

Reply with the link, a one-line summary of each option, and a recommendation. Ask which to build, then **stop and wait**. Mixes such as "B with A's header" are fine: update the page if the result is not obvious, and wait again.

## 4. Implement the choice

- Check `git status` first. Leave unrelated uncommitted changes alone.
- Rebuild the design in the existing React and Tailwind structure, following `CLAUDE.md` and `docs/CODE-STRUCTURE.md`. Do not paste in the mockup HTML.
- Keep the data, actions and states listed in phase 1. Do not change money logic or GraphQL unless the user agreed to it.
- Put copy in `en.json`. Reuse existing tokens and `components/ui/` controls. Ask before adding a dependency.
- Keep touch targets at 44px or more, visible keyboard focus, reduced-motion support, and a working light appearance.
- Update `DESIGN.md`, `PRODUCT.md` and `README.md` where the change makes them inaccurate.
- Run `pnpm check` and fix failures caused by the change.

Finish with what changed, the check result, anything that differs from the chosen option, and the route and states to look at in `pnpm dev`. Do not commit unless asked.
