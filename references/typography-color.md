# Typography & Color

## Typography
- One sans family for UI (system stack is a valid, fast choice);
  a display face only for marketing headlines.
- Scale: 12/14/16/18/20/24/30/36px. Body ≥16px on mobile.
- Line length 45–75 characters; line-height 1.5 body, 1.2 headings.
- Hierarchy via size + weight + spacing; avoid all-caps body text,
  avoid centered long paragraphs, left-align by default (RTL-aware).
- Numbers in tables: tabular figures (`font-variant-numeric: tabular-nums`).
- Bengali/complex scripts: use a font with correct conjunct shaping
  (e.g. Noto Sans Bengali), test যুক্তাক্ষর rendering, line-height ≥1.6.

## Color
- Build from roles: primary, accent, success, warning, danger, info,
  bg, surface, border, text, text-muted.
- 60-30-10 as a starting balance: neutral surfaces dominate, brand supports,
  accent is rare and meaningful.
- Never encode meaning by color alone — add icon/text/pattern.
- Contrast (WCAG AA): body text ≥4.5:1, large text/UI ≥3:1.
  Test brand colors; darken for text use if needed.
- Dark mode: desaturate brights slightly, elevate with surface lightness
  (not only shadow), re-check contrast.
- Data viz: colorblind-safe categorical palette, direct labels over legends
  where possible, consistent color meaning across charts.

## Pairing checks
- [ ] Headline vs body clearly distinct at a glance
- [ ] Muted text still ≥4.5:1 on its surface
- [ ] Links distinguishable without hover (underline or strong color+weight)
- [ ] Focus ring visible on every background it appears on
