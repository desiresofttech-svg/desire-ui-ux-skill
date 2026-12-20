# Mobile App Design

## Foundations
- Design at 375–412px width first; thumb zones: primary actions low,
  destructive actions away from easy reach.
- Touch targets ≥44px (iOS) / 48dp (Android); 8px minimum gap.
- Respect platform conventions (back behavior, gestures, safe areas,
  Dynamic Type / font scaling) — custom only with a reason.

## Navigation
Bottom nav 3–5 items for top-level; stack navigation for depth;
modals/sheets for focused tasks. Preserve scroll/state on back.

## Screens
- One job per screen; primary CTA sticky at bottom for forms/checkout.
- Lists: scannable rows, swipe actions discoverable (also in overflow menu),
  pull-to-refresh where content updates.
- Loading: skeletons; offline: cached content + clear banner + retry.

## Forms & input
Correct keyboard types, autocomplete/one-time-code support, inline errors,
never clear entered data. Biometric unlock where appropriate.

## Onboarding & permissions
Value before signup where possible; ask permissions in context with a
reason; graceful denial paths; skippable tours.

## Notifications
Opt-in with value stated; categories user-controlled; deep-link to the
exact content; respect quiet hours and OS settings.

## Checklist
- [ ] One-handed use of top task
- [ ] Safe areas / notch / gesture bar respected
- [ ] Font scaling tested (largest setting)
- [ ] Offline + slow-network states designed
- [ ] Back behavior predictable everywhere
