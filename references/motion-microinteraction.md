# Motion & Micro-interactions

## Purpose test
Motion must do one of: explain a change (where did that go?),
guide attention (what's new?), confirm an action (saved ✓),
or express brand (sparingly, marketing only). If none, remove it.

## Timing & easing
- Micro feedback: 120ms. UI transitions: 200ms. Larger moves: 320ms max.
- Ease-out for entrances, ease-in for exits, ease-in-out for moves.
- Animate transform/opacity only (performance); never animate layout
  properties on scroll.

## Patterns
- Button press: subtle scale/shade; loading state keeps width.
- Page/view change: fade+slight rise, or shared-element where it clarifies.
- List add/remove: animate the gap so context is preserved.
- Success: check draw-in or toast slide; error: gentle shake is optional —
  message clarity matters more.
- Skeleton shimmer: slow, subtle; stop under reduced motion.

## Accessibility
Honor `prefers-reduced-motion`: replace movement with instant/fade.
No auto-playing motion that can't be paused; no parallax on content pages.

## Checklist
- [ ] Every animation passes the purpose test
- [ ] Durations from tokens (120/200/320)
- [ ] Reduced-motion variant defined
- [ ] 60fps on a mid-range phone (transform/opacity only)

## Effect catalogue (use sparingly, one hero effect per page)
- **Gradient mesh / blob hero:** low opacity (≤ 0.2), slow drift (20s+),
  behind text only. Never behind body copy or forms.
- **Glass panel:** one panel over a quiet background; always provide a
  solid fallback where `backdrop-filter` is unsupported, and re-check
  text contrast on the blurred result.
- **Scroll reveal:** 24px rise + fade, staggered ≤ 240ms, once only.
  Content must be visible without JavaScript.
- **Count-up numbers:** only for figures the user should notice; land on
  the exact value, tabular numerals so width does not jitter.
- **Tilt / magnetic hover:** pointer devices only, ≤ 4 degrees / a few
  pixels. Never on touch, never on destructive actions.
- **Marquee:** pause on hover, duplicate content `aria-hidden`, stop
  entirely under reduced motion.
- **Skeleton shimmer:** match the real layout's shape; stop when data
  arrives; no shimmer under reduced motion.
- **Command palette (Ctrl/Cmd+K):** full keyboard path — arrows, Enter,
  Esc, focus returns to the trigger. A shortcut, never the only route.
- **Carousel:** pause on hover/focus, dots + arrows, no autoplay under
  reduced motion, slides readable without animation.

## Anti-patterns (the generated look)
- Purple-blue gradient on every surface; emoji standing in for icons.
- Identical card grids section after section; uniform spacing everywhere.
- Everything pill-shaped; shadows with no light source logic.
- Stock microcopy ("Welcome back!", "Supercharge your workflow").
- Animation on scroll for every element; parallax on content pages.
