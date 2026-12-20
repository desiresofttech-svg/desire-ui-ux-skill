# UX Process — Stage by Stage

## 1. Discovery
Inputs: business goal, audience, constraints, existing product/analytics.
Outputs: design brief (`templates/design-brief.md`), success metric,
assumption log. Questions that matter: Who hurts most today? What does
success look like in numbers? What must not change?

## 2. Research
- **Competitor teardown:** 3–5 products; capture flows, not just screens;
  note what to adopt, avoid, and differentiate on.
- **User evidence:** interviews (5–8), support tickets, reviews, analytics
  funnels. Separate observed behavior from opinions.
- **Heuristic scan** of the current product using `audit-checklist.md`.
Output: prioritized problem list with evidence links.

## 3. Information architecture
- Card-sort mentally: group by user task, not by org chart or database table.
- Name sections in user words ("Orders", not "Transactions module").
- Depth vs breadth: prefer shallow + scannable for consumer, structured
  trees are acceptable for pro tools with search.
- Every screen reachable in ≤3 taps/clicks from home for top tasks.

## 4. User flows & journeys
Map entry → steps → decision points → success/failure exits.
Include edge cases: no permission, expired session, offline, partial data.
Template: `templates/user-journey.md`.

## 5. Wireframes
Low fidelity, real copy lengths, grayscale. Validate hierarchy and flow
before visual design. Annotate interactions; do not decorate.

## 6. UI design
Apply tokens, type scale, spacing. Design responsive behavior per
breakpoint (375 / 768 / 1280), not just scaled versions.

## 7. Prototype & usability test
- Tasks, not opinions: "Buy the cheapest plan" beats "Do you like it?"
- 5 users find most severe issues; fix severity 3–4 first.
- Record: task success, time, errors, verbatim friction quotes.

## 8. Handoff & design QA
Specs + tokens + state matrix + assets. Review the built UI against the
design (spacing, states, responsive) and file differences as bugs.

## 9. Measure & iterate
Track the success metric from discovery. A/B test only with enough
traffic; otherwise ship, observe, and iterate in small steps.

## Common failure modes
- Designing screens before agreeing on the problem
- Copying a competitor's UI without their context
- Polishing visuals while the flow is broken
- No empty/error states → developers improvise them
- Handoff as screenshots with no values or states
