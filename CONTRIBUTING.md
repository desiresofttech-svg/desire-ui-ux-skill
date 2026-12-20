# Contributing

Thanks for helping improve Desire UI/UX Skill.

## Ways to contribute
- Fix typos, broken links, or unclear guidance
- Add a tested UI pattern (with when-to-use / when-not-to-use)
- Improve accessibility, mobile, dashboard, or e-commerce checklists
- Improve the demo (no external assets/fonts/images — keep it self-contained)
- Translate documentation (keep the English source as canonical)

## Rules
1. Write in your own words. Do not copy text, images, or assets from other
   websites or any copyrighted source. Link to sources instead.
2. No fake metrics, testimonials, or star/download claims.
3. Every new pattern needs: purpose, anatomy, states, accessibility notes,
   and a small example.
4. Keep tokens in sync: `templates/tokens.css` and `templates/tokens.json`
   must describe the same values.
5. Test the demo at mobile (375px) and desktop (1280px) widths, light + dark.

## Pull requests
- One topic per PR, clear title, short description of what changed and why.
- Mention how you verified it (screenshot, link check, JSON validation).

## Code of conduct
Be respectful and constructive. Harassment or spam will be removed.

## New here? Start small
- Look for issues labelled `good first issue` — they are scoped to be finishable.
- Check `ROADMAP.md` for planned work anyone can claim.
- No code needed: translations, screenshots, typo fixes, and clearer
  explanations are real contributions.
- Not sure if an idea fits? Open a feature-request issue first and ask.

## Adding a sample page
1. Copy an existing page in `examples/` and reuse `examples/assets/examples.css`.
2. Use only the design tokens — no new hard-coded colours.
3. Add a screenshot to `docs/screenshots/` and a section in `docs/GUIDE.md`
   explaining the design decisions.
4. Verify at desktop and 375px mobile widths before opening the PR.

Every merged contribution is credited in `CHANGELOG.md`.
