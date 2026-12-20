# Web Dashboard & SaaS Design

## Layout
Sidebar nav (grouped, collapsible) + top bar (search, workspace switcher,
profile) + content with max-width for reading, full-width for data.
Density toggle (comfortable/compact) for pro users.

## Home / overview
Answer "what needs my attention?" first: key metrics with trend + period,
alerts/tasks, recent activity. Every number needs context
(vs previous period, target, or threshold) and a drill-down.

## Data tables & lists
See `ui-patterns.md`. Add: bulk actions with selection count, saved views,
column chooser for wide tables, export, row-level status chips with text.

## Charts
Right chart for the question (trend=line, compare=bar, part=stacked bar;
avoid pie >4 slices). Direct labels, units, empty/loading states,
table alternative for accessibility.

## Settings & admin
Grouped by consequence; dangerous zone separated and confirmed;
role/permission UI shows who can do what in plain language;
audit log for sensitive actions.

## States at scale
Skeleton → data; partial failure per widget (not whole page);
permission-denied explains how to request access;
first-run setup checklist instead of empty dashboard.

## Performance UX
Optimistic UI for safe actions, undo instead of confirm where possible,
progress for long jobs with cancel, never block the whole UI for one widget.

## Checklist
- [ ] Attention-first home, metrics have context + drill-down
- [ ] Tables: sort/filter/search/bulk/export decided
- [ ] Per-widget loading/error/empty states
- [ ] Roles & permissions understandable
- [ ] Keyboard shortcuts for power users (documented, optional)
