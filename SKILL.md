---
name: desire-ui-ux
description: Professional-grade UI/UX design system for AI agents — discovery, UX research, information architecture, wireframes, UI design, design tokens, prototyping, usability testing, developer handoff, and heuristic audits for web, dashboard, e-commerce, and mobile apps. Use when designing, redesigning, reviewing, or auditing any user interface.
license: MIT
---

# Desire UI/UX Skill

A complete, professional UI/UX workflow an AI agent can actually execute.
Built on established UX practice, written in original words.

## When to use
- Designing a new website, landing page, dashboard, e-commerce flow, or mobile app
- Redesigning or auditing an existing interface
- Building a design system / tokens / component specs
- Preparing developer handoff, or reviewing a build against the design

## Golden rules (never break)
1. **Users and tasks first.** Every screen answers: who is here, what is
   their #1 job, what is the single primary action?
2. **One primary action per view.** Secondary actions are visually quieter.
3. **Hierarchy before decoration.** Size, weight, spacing, and contrast
   create order; color and motion only reinforce it.
4. **Design every state.** Default, hover, focus, active, disabled,
   loading, empty, error, success, offline, permission-denied.
5. **Accessible by default.** WCAG 2.2 AA: contrast ≥ 4.5:1 body text,
   visible focus, ≥ 44px touch targets, labels on every input,
   keyboard-complete flows. See `references/accessibility.md`.
6. **Tokens, not magic numbers.** Colors/spacing/type/radius/motion come
   from `templates/tokens.css` / `tokens.json`.
7. **Real content, real data shapes.** No lorem ipsum in final designs;
   test with longest names, zero items, and 10,000 items.
8. **Mobile is not a shrunk desktop.** Re-prioritize content and actions
   per breakpoint; test 375px and 1280px minimum.
9. **Measure, don't argue.** Prefer a 5-user test or analytics over taste.
10. **Verify before claiming done.** Screenshot/inspect the real UI at
    mobile + desktop, light + dark, before handover.
11. **Designed by a human, not generated-looking.** One signature colour,
    the rest neutral; gradients subtle and purposeful, never everywhere.
    No emoji as icons — draw consistent 1.5px-stroke inline SVG. Vary the
    rhythm: not every section is the same card grid; use asymmetry, offset,
    and deliberate whitespace. Specific, realistic content (real-shaped
    names, non-round numbers, actual dates) and plain human microcopy —
    no stock phrases, no marketing buzzwords.
12. **Motion with restraint.** Animate only to explain a change, guide
    attention, or confirm an action. Tokens: 120ms micro, 200ms UI,
    360ms large; ease-out in, ease-in out, gentle spring only for playful
    confirmations. Transform/opacity only. `prefers-reduced-motion`
    removes movement, never content. If everything moves, nothing matters.

## Workflow (10 stages)

### 1. Discovery
Fill `templates/design-brief.md`: business goal, audience, top tasks,
constraints, platforms, brand assets, success metric, deadline.
Ask at most one round of clarifying questions; state assumptions for the rest.
**Gate:** goal + audience + #1 task written in one sentence each.

### 2. Research
Competitor/teardown scan (3–5 products), existing analytics/support themes,
user interviews or proxy evidence. Record findings as decisions, not trivia.
**Gate:** every major design choice traces to evidence or a stated assumption.

### 3. Information architecture
Sitemap / nav model, naming in the user's words, max 7±2 top-level items,
search + browse both considered. Use `templates/user-journey.md` for key flows.
**Gate:** a new user can predict where the top 3 tasks live.

### 4. Wireframe (low-fi first)
Layout, hierarchy, and flow before color. Gray boxes, real copy lengths.
Cover happy path + empty/error states.
**Gate:** primary action obvious in a 5-second squint test.

### 5. UI design (hi-fi)
Apply type scale, color system, spacing scale from tokens.
See `references/typography-color.md` and `references/ui-patterns.md`.
**Gate:** contrast checked, one primary action, consistent components.

### 6. Design system
Tokens → components → patterns. Spec each component with
`templates/component-spec.md` (anatomy, variants, states, a11y, do/don't).
**Gate:** no one-off colors/spacing outside tokens.

### 7. Prototype
Clickable flow for the top tasks; realistic data; motion per
`references/motion-microinteraction.md` (purpose first, 120–320ms).
**Gate:** a tester can complete the #1 task without instructions.

### 8. Usability test
5 users (or 5 proxy walkthroughs), task-based, think-aloud.
Fix severity-3/4 issues before visual polish.
**Gate:** task success + top 3 friction points recorded.

### 9. Handoff
Specs, tokens, assets (SVG first), responsive rules, state matrix,
acceptance checklist. Developers should never have to guess a value.
**Gate:** every value in the design exists in tokens/specs.

### 10. Audit & iterate
Score against `references/audit-checklist.md`; report with
`templates/ux-audit-report.md`; prioritize by impact × effort.
**Gate:** findings have severity, evidence, and a concrete fix.

## Decision rules
| Situation | Rule |
|---|---|
| Two competing layouts | Pick the one with clearer primary action; test if stakes are high |
| Dense data (dashboard/admin) | Density is fine if hierarchy + scanning aids (alignment, grouping, sticky headers) are strong |
| Marketing/landing | One message, one CTA above the fold; proof near the claim |
| Forms | One column, labels above fields, inline validation, never clear entered data on error |
| Destructive action | Confirm or offer undo; never place next to the primary action |
| Empty state | Explain + one action to fill it; never a blank screen |
| Error | Say what happened, why, and how to fix it — in plain language |
| New component needed | Check patterns first; extend before inventing |
| Brand color fails contrast | Darken/lighten for text use; keep brand hue for large/graphic elements |
| Animation idea | Keep only if it explains change, guides attention, or confirms action |

## Platform guides
- Mobile app: `references/mobile-app.md`
- Web dashboard / SaaS / admin: `references/web-dashboard.md`
- E-commerce & forms: `references/ecommerce-forms.md`
- Full process detail: `references/ux-process.md`
- Tokens: `references/design-tokens.md`
- Accessibility: `references/accessibility.md`
- Motion: `references/motion-microinteraction.md`
- Audit: `references/audit-checklist.md`

## Quality gates (before delivery — all must pass)
- [ ] Primary action obvious on every screen
- [ ] All states designed (loading/empty/error/success/disabled)
- [ ] Contrast AA, focus visible, targets ≥ 44px, labels present
- [ ] Responsive checked at 375px and 1280px, light + dark
- [ ] Tokens used everywhere; no magic numbers
- [ ] Real-content test: longest text, zero items, many items
- [ ] Keyboard-only completion of the #1 task
- [ ] Screenshot evidence reviewed (not just code)

## Output format for design tasks
1. Brief summary + assumptions
2. IA / flow (list or diagram in text)
3. Screen-by-screen design with component + token references
4. State matrix
5. Accessibility notes
6. Handoff notes + open questions
