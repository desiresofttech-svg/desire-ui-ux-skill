# Desire UI/UX Skill — Full Guide

Everything in this repo is free to use, copy, and improve (MIT).
This guide shows the samples, explains *why* each design decision was made,
and how you can use — and improve — the system in your own project.

## Samples at a glance

| Sample | File | What it teaches |
|---|---|---|
| Studio homepage | [`examples/homepage.html`](../examples/homepage.html) | Hero, services, work, process, pricing, one clear CTA |
| Dashboard | [`examples/dashboard.html`](../examples/dashboard.html) | Sidebar, KPI cards, chart, activity feed, orders table |
| Login & register | [`examples/auth.html`](../examples/auth.html) | Social login, validation, password meter, show/hide password |
| Components | [`examples/components.html`](../examples/components.html) | Buttons, cards, table, forms, alerts, tabs, modal, toast, empty state |
| Token playground | [`examples/playground.html`](../examples/playground.html) | Live colour/radius/density/dark editor, copy CSS variables |
| E-commerce | [`examples/ecommerce.html`](../examples/ecommerce.html) | Category filter, cart drawer, quantity + totals, free-delivery logic |
| All-in-one demo | [`examples/demo/index.html`](../examples/demo/index.html) | Landing + dashboard + mobile UI, light/dark toggle |

Open any file in a browser — no build step, no internet needed.
Shared styles live in [`examples/assets/examples.css`](../examples/assets/examples.css).

## Screenshots

### Studio homepage
![Studio homepage](screenshots/homepage-v3.png)

### Dashboard
![Dashboard](screenshots/dashboard-v3.png)

### Login & register
![Login and register](screenshots/auth-v3.png)

### Components — buttons, cards, table, forms
![Components](screenshots/components-v3.png)

### Dashboard on mobile
![Dashboard on mobile](screenshots/dashboard-mobile-v3.png)

### Token playground
![Token playground](screenshots/playground-v3.png)

### E-commerce with cart drawer
![E-commerce](screenshots/ecommerce-v3.png)

## Why these designs work

### Homepage
- **One promise in the hero**, one primary button. Visitors decide in seconds.
- Service cards say the *benefit*, not the technology.
- Work cards show a result ("orders up 3×"), not just a pretty picture.
- Pricing is visible with a highlighted popular plan — hiding prices loses trust.
- The same CTA ("Start a project") repeats; every section leads to it.

### Dashboard
- **Attention first**: KPI cards answer "how are we doing?" before any table.
- Every metric carries context (▲ 12.4% vs last month) — a bare number means nothing.
- Status chips always include text, never colour alone (colour-blind safe).
- Numbers are right-aligned so columns scan vertically.
- On mobile the sidebar disappears and cards stack — nothing is cut off.

### Login & register
- Labels stay visible (placeholders alone disappear while typing).
- Errors explain the fix ("Enter a valid email, like you@example.com")
  and never clear what the user typed.
- Password field has show/hide and a strength meter with a plain-language hint.
- Social login first (fewer passwords), email as the fallback.
- Only ask what you need: phone is optional and says why.

### Components
- **One primary button per view**; destructive actions are red and confirmed in a modal.
- Minimum 44px touch targets, visible focus rings for keyboard users.
- Tables: sticky meaning via headers, zebra/hover rows, pagination with a count.
- Empty states explain what will appear and offer the next action.
- Toasts confirm success without blocking the user.

## Use it in your project

1. Copy `templates/tokens.css` (or `tokens.json`) into your project.
2. Change the colour variables once — every component follows.
3. Copy component HTML from `examples/components.html` and keep the class names.
4. With an AI agent: install the skill (see the main README), then prompt, e.g.
   *"Use the Desire UI/UX skill to design a checkout page for a grocery store,
   mobile-first, with order summary and bKash payment."*

## Improve it — contributions welcome

Anyone can improve this system. See [`CONTRIBUTING.md`](../CONTRIBUTING.md):
pick a `good first issue`, add a sample page, translate a guide, improve
accessibility, or propose a new pattern. Every merged improvement is credited
in the changelog.

## Quality checklist (before you ship any screen)

- [ ] One primary action, obvious in 3 seconds
- [ ] All states designed: empty, loading, error, success, disabled
- [ ] Text contrast ≥ 4.5:1, touch targets ≥ 44px, focus visible
- [ ] Works at 360px wide and with a keyboard only
- [ ] Status never shown by colour alone
- [ ] Real content lengths tested (long names, big numbers, Bangla text)

## Why this instead of the alternatives?

- **Component library** — parts without process: no research, IA, states
  discipline, or audit. This skill adds the process and the checklist.
- **Design template / UI kit** — pictures an AI agent cannot execute,
  usually happy-path only. Here every pattern ships as working code.
- **Prompt pack** — words with nothing to verify against. Here tokens,
  live samples, and a severity-scored audit close the loop.
- **This system** — agent-executable skill + 10-stage UX process +
  framework-agnostic tokens (CSS/JSON) + live samples + heuristic audit +
  zero dependencies + Bangla/RTL-ready notes, MIT licensed.

## Designed to look hand-made, not generated

- One signature colour (deep teal); everything else warm neutral.
  Gradients appear once per page, quietly, behind the hero.
- No emoji icons — consistent 1.5px-stroke inline SVG, drawn for this system.
- Editorial type: serif display headings with tight tracking against a
  plain, readable body face; left-aligned, asymmetric hero.
- Sections change rhythm — offset counters, dense table, airy FAQ —
  instead of the same card grid repeated.
- Content is specific: non-round figures, real-shaped names and dates,
  placeholder quotes labelled as placeholders. No invented ratings.
- Motion is restrained and purposeful; `prefers-reduced-motion` stills it.
