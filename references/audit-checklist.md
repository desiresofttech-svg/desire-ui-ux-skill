# UX Audit Checklist

Heuristic audit based on Nielsen's 10 usability heuristics (paraphrased),
plus accessibility and visual checks. Score each item:
Pass / Minor / Major / Critical, with evidence and a concrete fix.
Report template: `templates/ux-audit-report.md`.

## 1. Visibility of system status
- [ ] User always knows where they are and what just happened
- [ ] Loading, saving, and progress are shown for waits >300ms

## 2. Match with the real world
- [ ] Words, icons, and order follow user conventions, not system jargon
- [ ] Dates/numbers/currency in local formats

## 3. User control & freedom
- [ ] Clear exits from flows; back/undo works; drafts preserved
- [ ] Destructive actions confirmable or undoable

## 4. Consistency & standards
- [ ] Same action = same label, place, and style everywhere
- [ ] Platform conventions followed (or deviations justified)

## 5. Error prevention
- [ ] Constraints and defaults prevent invalid input
- [ ] Dangerous actions separated from frequent ones

## 6. Recognition over recall
- [ ] Options visible; user need not remember previous screens
- [ ] Recent/frequent items surfaced where helpful

## 7. Flexibility & efficiency
- [ ] Shortcuts/bulk actions for frequent expert tasks
- [ ] Defaults and autofill reduce typing

## 8. Aesthetic & minimalist design
- [ ] No element competes with the primary action
- [ ] Hierarchy readable in a 5-second squint test

## 9. Error recovery
- [ ] Errors in plain language: what, why, how to fix
- [ ] Entered data preserved; focus moved to the problem

## 10. Help & documentation
- [ ] Contextual help at the point of need; searchable docs
- [ ] Empty states teach the next step

## Accessibility & visual (always audit)
- [ ] Contrast AA, focus visible, targets ≥44px, labels complete
- [ ] 375px + 1280px, light + dark, 200% zoom
- [ ] States complete: loading/empty/error/success/disabled

## Severity guide
- **Critical:** blocks a top task or loses data/money.
- **Major:** task possible but slow/error-prone for many users.
- **Minor:** friction or inconsistency; fix in batch.
Prioritize: severity × frequency, quick wins first.
