<p align="center">
  <img src="assets/banner.svg" alt="Desire UI/UX Skill — professional-grade UX process for AI coding agents" width="100%">
</p>

<p align="center">
  <a href="https://desiresofttechbd.blogspot.com">
    <img src="assets/desire-softtech-logo.jpg" alt="Desire Softtech" width="340">
  </a>
</p>

<p align="center">
  <a href="https://desiresofttechbd.blogspot.com"><strong>Website</strong></a> ·
  <a href="https://www.facebook.com/Ziaur.dst"><strong>Facebook</strong></a> ·
  <a href="https://www.youtube.com/@desiresofttech"><strong>YouTube</strong></a> ·
  <a href="https://github.com/desiresofttech-svg"><strong>GitHub</strong></a>
</p>

<h1 align="center">Desire UI/UX Skill</h1>

<p align="center">
  <strong>An open-source, professional-grade UI/UX design system for AI agents.</strong><br>
  Discovery → research → IA → wireframe → UI → design system → prototype →
  usability test → handoff → audit — in one installable skill.
</p>

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue.svg">
  <img alt="WCAG 2.2 AA" src="https://img.shields.io/badge/accessibility-WCAG%202.2%20AA-green.svg">
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-none-brightgreen.svg">
</p>

---

## Why this exists

AI coding agents write code fast, but their interfaces often skip the steps
professional design teams never skip: research, information architecture, design
tokens, every UI state, accessibility, and verification. This skill packages
that professional process so any agent — Claude Code, Cursor, Muse, or a
generic LLM workflow — designs like a professional design team, not a template.

Built as an original, practical system by Desire Softtech.

## Features

- 🧭 **10-stage workflow** with a quality gate at every stage ([`SKILL.md`](SKILL.md))
- 🎨 **Design tokens** ready to use: [`templates/tokens.css`](templates/tokens.css) +
  [`templates/tokens.json`](templates/tokens.json) (light + dark, reduced motion)
- ♿ **Accessibility by default** — WCAG 2.2 AA checklist
  ([`references/accessibility.md`](references/accessibility.md))
- 📱 **Platform guides** — mobile app, web dashboard/SaaS, e-commerce & forms
- 🧩 **UI pattern library** — navigation, tables, modals, empty states, pricing, onboarding
- 🔍 **Heuristic audit checklist** with severity scoring + report template
- 📝 **Templates** — design brief, user journey, component spec, audit report
- ✨ **Advanced effects layer** — gradient mesh hero, glass, scroll reveal,
  count-up, tilt, marquee, skeleton shimmer, command palette (Ctrl/Cmd+K),
  theme switcher, OTP, stepper, timeline — vanilla, reduced-motion safe
  ([`examples/assets/advanced.css`](examples/assets/advanced.css))
- 🖥️ **Self-contained demo** — landing + dashboard + mobile UI, light/dark,
  zero external assets ([`examples/demo/index.html`](examples/demo/index.html))
- 🔒 **No dependencies, no tracking, MIT licensed**



## Why this instead of the alternatives?

Honest comparison by category — each has its place; this project exists
because none of them covers the whole job an AI agent (or a small team)
actually faces:

| | Component library | Design template / UI kit | Prompt pack | **Desire UI/UX Skill** |
|---|---|---|---|---|
| What you get | Code components | Static screens | Text prompts | **Executable skill + process + tokens + live samples** |
| UX process (research → IA → test → handoff) | — | — | Partial, in prose | **10 stages with quality gates** |
| Design tokens | Sometimes, framework-bound | In the design file only | — | **CSS + JSON, framework-agnostic, live playground** |
| Works with AI coding agents | Agent must guess usage | Agent cannot run it | Yes, but nothing to verify against | **Built for agents; samples + audit checklist to verify** |
| States & accessibility | Varies by component | Happy path only | Rarely specified | **Every state, WCAG 2.2 AA, reduced-motion built in** |
| Dependencies | Framework + build step | Design tool licence | None | **Zero — vanilla CSS/JS, open any sample in a browser** |
| Localisation readiness | Varies | Rarely | — | **Bangla/RTL-ready notes, taka/Bangladesh-realistic samples** |
| Licence | Varies | Often restrictive | Varies | **MIT — use commercially, keep the notice** |

In short: a library gives you parts, a template gives you pictures, a
prompt pack gives you words. This gives your agent (or your team) the
**process, the parts, the pictures, and the checklist** — and every claim
is backed by a sample page you can open and inspect, not a screenshot of
someone else's work.

## Live demo — see the designs running, not code

**▶ [Open the live samples](https://desiresofttech-svg.github.io/desire-ui-ux-skill/)** · [Homepage](https://desiresofttech-svg.github.io/desire-ui-ux-skill/examples/homepage.html) · [Dashboard](https://desiresofttech-svg.github.io/desire-ui-ux-skill/examples/dashboard.html) · [Login/Register](https://desiresofttech-svg.github.io/desire-ui-ux-skill/examples/auth.html) · [Components](https://desiresofttech-svg.github.io/desire-ui-ux-skill/examples/components.html) · [Playground](https://desiresofttech-svg.github.io/desire-ui-ux-skill/examples/playground.html) · [E-commerce](https://desiresofttech-svg.github.io/desire-ui-ux-skill/examples/ecommerce.html)

## Samples (open in any browser, no build step)

| Sample | File |
|---|---|
| 🏠 Studio homepage | [`examples/homepage.html`](examples/homepage.html) |
| 📊 Dashboard | [`examples/dashboard.html`](examples/dashboard.html) |
| 🔐 Login & register | [`examples/auth.html`](examples/auth.html) |
| 🧩 Buttons, cards, table, forms, modal, toast | [`examples/components.html`](examples/components.html) |
| 🎛️ Token playground (live editor) | [`examples/playground.html`](examples/playground.html) |
| 🛒 E-commerce + cart drawer | [`examples/ecommerce.html`](examples/ecommerce.html) |
| 📱 All-in-one demo (light/dark) | [`examples/demo/index.html`](examples/demo/index.html) |

Full screenshot guide with the reasoning behind every design:
**[`docs/GUIDE.md`](docs/GUIDE.md)**

![Dashboard sample](docs/screenshots/dashboard-v3.png)

## Improve it with us
Anyone can contribute — new samples, translations, accessibility fixes,
better patterns. Start with [`CONTRIBUTING.md`](CONTRIBUTING.md) and
[`ROADMAP.md`](ROADMAP.md); look for `good first issue` labels.

## Quick install

### Option A — installer script (safe: backs up before overwriting)

```bash
git clone https://github.com/desiresofttech-svg/desire-ui-ux-skill.git
cd desire-ui-ux-skill
./install.sh                                  # → ~/.muse/skills/desire-ui-ux
./install.sh ~/.muse/skills/desire-ui-ux     # custom target
./install.sh ./.muse/skills/desire-ui-ux     # per-project install
```

### Option B — manual copy

Copy `SKILL.md`, `references/`, and `templates/` into your agent's skills
folder, keeping the structure.

### Per tool

| Tool | Where to put it |
|---|---|
| **Claude Code** | `~/.muse/skills/desire-ui-ux/` (personal) or `.muse/skills/desire-ui-ux/` (project) |
| **Cursor** | Add `SKILL.md` content to `.muse/rules/` or reference the folder in your rules |
| **Muse** | `~/workspace/custom-skills/desire-ui-ux/` |
| **Any other AI agent** | Point it at `SKILL.md` as system/project instructions; references load on demand |

## Usage examples

Ask your agent in plain language — the skill triggers on design work:

```text
Use the desire-ui-ux skill to design a dashboard for a clinic appointment system.
Start with a design brief, then IA, then screens with tokens.
```

```text
Audit my checkout flow with the desire-ui-ux audit checklist.
Score severity and give me the top 5 fixes.
```

```text
Redesign this landing page: one primary CTA, WCAG AA contrast,
mobile 375px + desktop 1280px, light and dark.
```

```text
Create a design system for my app: tokens, button/card/form specs
with every state, using the component-spec template.
```

## Demo

Open [`examples/demo/index.html`](examples/demo/index.html) in any browser —
no build step, no internet needed. It shows a landing hero, a dashboard
(metrics, chart, data table), a mobile UI, and a validated form, all built
only from this system's tokens, with a light/dark toggle and responsive
layout. Use it as a visual reference or a starting point.

## Repository structure

```text
desire-ui-ux-skill/
├── SKILL.md                  # Core skill: workflow, rules, quality gates
├── README.md
├── LICENSE                   # MIT
├── install.sh                # Safe installer (backup before overwrite)
├── references/
│   ├── ux-process.md         # Stage-by-stage process
│   ├── ui-patterns.md        # Pattern library
│   ├── design-tokens.md
│   ├── typography-color.md
│   ├── accessibility.md      # WCAG 2.2 AA
│   ├── mobile-app.md
│   ├── web-dashboard.md
│   ├── ecommerce-forms.md
│   ├── motion-microinteraction.md
│   └── audit-checklist.md    # Nielsen heuristics, paraphrased
├── templates/
│   ├── design-brief.md
│   ├── ux-audit-report.md
│   ├── user-journey.md
│   ├── component-spec.md
│   ├── tokens.css
│   └── tokens.json
├── examples/demo/index.html  # Self-contained demo
└── assets/                   # Original SVG banner + logo
```

## Roadmap

- [ ] Figma token export guide
- [ ] Tailwind / React component examples using the tokens
- [ ] Bengali (বাংলা) documentation translation
- [ ] More patterns: AI chat UX, onboarding checklists, settings
- [ ] Community pattern contributions

## Contributing

Issues and pull requests are welcome — see
[`CONTRIBUTING.md`](CONTRIBUTING.md). Golden rule: write in your own words,
link sources, never copy others' content.

## License

[MIT](LICENSE) © 2026 Md. Ziaur Rahman / Desire Softtech.
Use it in personal and commercial projects; keep the copyright notice.

---

<p align="center">
  <a href="https://desiresofttechbd.blogspot.com">
    <img src="assets/desire-softtech-logo.jpg" alt="Desire Softtech" width="260">
  </a><br>
  <strong>Desire Softtech</strong> — websites, mobile apps, e-commerce, SaaS &amp; AI automation<br>
  <a href="https://desiresofttechbd.blogspot.com">Website</a> ·
  <a href="https://www.facebook.com/Ziaur.dst">Facebook</a> ·
  <a href="https://www.youtube.com/@desiresofttech">YouTube</a> ·
  <a href="https://github.com/desiresofttech-svg">GitHub</a><br>
  Founder: <strong>Md. Ziaur Rahman</strong>
</p>

<p align="center">If this skill improves your product's UX, a ⭐ helps others find it.</p>
