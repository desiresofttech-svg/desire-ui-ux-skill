# Accessibility (WCAG 2.2 AA)

Accessibility is a quality gate, not a phase. Target WCAG 2.2 AA.

## Perceivable
- Text contrast ≥4.5:1 (large ≥3:1); UI components/graphics ≥3:1.
- Meaning never by color alone; alt text for informative images,
  empty alt for decorative ones.
- Resize to 200% zoom without loss; reflow at 320px width.
- Captions/transcripts for audio/video content.

## Operable
- Full keyboard operation; logical focus order; visible focus indicator
  (never `outline: none` without a replacement).
- Touch targets ≥44×44px (WCAG 2.5.8 minimum 24px; 44px is our standard).
- No keyboard traps; Esc closes overlays; skip-to-content link on web.
- Respect `prefers-reduced-motion`; no flashing content.

## Understandable
- Labels + instructions on every input; errors identified in text,
  with fix suggestions; consistent navigation and naming.
- Language declared (`lang` attribute); plain language for errors.

## Robust
- Semantic HTML first (button, nav, main, label); ARIA only to fill gaps,
  correct roles/states (`aria-expanded`, `aria-current`, live regions
  for async updates).
- Works with screen readers: test headings outline + one full task.

## Checklist
- [ ] Contrast checked (light + dark)
- [ ] Keyboard-only #1 task completed
- [ ] Focus visible everywhere, order logical
- [ ] All inputs labeled; errors announced
- [ ] Targets ≥44px; spacing prevents mis-taps
- [ ] Alt text / aria-labels reviewed
- [ ] Reduced-motion honored
- [ ] Zoom 200% / 320px reflow checked
