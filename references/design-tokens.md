# Design Tokens

Tokens are named design decisions. Change the token, change the product —
consistently. Files: `templates/tokens.css`, `templates/tokens.json`
(keep them in sync).

## Layers
1. **Primitive:** raw values (`#2563eb`, `1rem`). Never used directly in UI.
2. **Semantic:** purpose (`--color-primary`, `--color-text-muted`,
   `--color-danger`). Components use only semantic tokens.
3. **Component:** optional (`--button-primary-bg`) for large systems.

## Naming
`--<category>-<role>-<variant>`: `--color-surface-muted`,
`--space-4`, `--radius-md`, `--duration-fast`. Names describe purpose,
not appearance (`--color-danger`, not `--color-red`).

## Scales
- Spacing: 4pt base (4/8/12/16/20/24/32/40/48/64).
- Type: modular scale, base 16px, ratio ~1.2; line-height 1.2/1.5/1.7.
- Radius: sm/md/lg/full only.
- Shadow: sm/md; elevation must mean layering, not decoration.
- Motion: 120/200/320ms, ease-out; respect reduced motion.

## Theming
Dark mode = semantic token remapping under `[data-theme="dark"]`, not
inverted colors. Check contrast in both themes. Brand themes override
primary/accent only; semantic success/warning/danger stay recognizable.

## Rules
- No hard-coded hex/px in components (lint or review for it).
- New token needs a reuse case; one-offs are component styles.
- Token changes are changelogged like API changes.
- Export formats: CSS variables (web), JSON (tools/native), platform
  transforms (Style Dictionary or similar) when needed.
