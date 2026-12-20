# UI Patterns

Each pattern: purpose, anatomy, states, accessibility, do/don't.

## Navigation
- **Top bar (web):** logo left, ≤7 links, one CTA right. Sticky only if it
  earns its height. Mobile: hamburger + visible primary CTA.
- **Sidebar (app/dashboard):** grouped sections, active state unmistakable,
  collapsible on tablet, bottom nav or drawer on mobile.
- **Bottom nav (mobile):** 3–5 destinations, icon + label, badge sparingly.
- **Tabs:** peer views of the same object; never hide primary actions in tabs.
- **Breadcrumbs:** deep hierarchies only; current page not a link.

## Buttons & actions
- One primary (filled), secondary (outline/ghost), destructive (danger,
  separated). Verb-first labels: "Save changes", not "OK".
- States: default/hover/focus-visible/active/disabled/loading (spinner +
  disabled, keep width). Min height 44px on touch.

## Cards
Group related content; whole card clickable only if it has one destination.
Title → key metric/content → one action. Avoid nested click targets.

## Tables (data)
Sticky header, right-align numbers, zebra or row dividers (not both heavy),
sortable headers announced, row actions in a consistent last column,
pagination or virtual scroll with total count. Mobile: card transform or
horizontal scroll with frozen first column — decide per data type.

## Forms
See `ecommerce-forms.md`. Summary: one column, labels above, inline errors,
correct input types/autocomplete, progress for multi-step.

## Modals, drawers, sheets
Modal = decision required now; drawer = detail without losing context;
bottom sheet = mobile actions/options. Always: Esc/close, focus trap,
return focus, backdrop click policy stated. Never stack modals.

## Feedback
- Toast: transient confirmation, auto-dismiss, no critical info only in toast.
- Inline banner: persistent state (offline, payment failed) with action.
- Skeleton screens for loading >300ms; spinner for short waits;
  progress bar when duration is knowable.

## Empty states
Icon/illustration (original), one-line explanation, one primary action.
First-run empty ≠ filtered-empty ≠ error — write each separately.

## Search & filters
Search input with clear button; filters show active count; results show
count + applied filters as removable chips; zero-result state suggests fixes.

## Pricing
Highlight one recommended plan, show total cost honestly (period, taxes/fees
note), feature comparison scannable, CTA per plan, FAQ below.

## Onboarding
Ask only what personalizes the next screen; skippable; progress shown;
teach by doing (checklist) rather than tour slides.

## Do / Don't
- Do reuse patterns; Don't invent a new control for a solved problem.
- Do label icons in navigation; Don't rely on icon-only meaning.
- Do keep primary action position consistent; Don't move it between steps.
