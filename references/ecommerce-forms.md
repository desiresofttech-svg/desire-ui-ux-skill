# E-commerce & Forms

## Product discovery
Search with suggestions + zero-result recovery; filters with active chips
and counts; sort that matches shopper intent; product cards: image,
name, price (with discount math honest), rating, one CTA.

## Product page
Gallery + zoom, price + stock + delivery estimate above the fold,
variant selectors that show unavailable options, sticky buy bar on mobile,
reviews with distribution, returns/shipping summary near CTA.

## Cart & checkout
- Guest checkout always; account creation after purchase.
- Show total early: items + shipping + taxes/fees, no surprises at payment.
- One column, steps with progress (or single page with sections),
  inline validation, address autocomplete, saved payment where safe.
- Trust signals near payment; error recovery keeps all entered data.
- Order confirmation: number, summary, delivery window, next steps,
  receipt by email/SMS.

## Forms (general)
- Labels above fields, one column, group related fields, mark optional
  (not only required), hint text before errors happen.
- Correct `type`/`autocomplete`; input masks sparingly; validate on blur
  and submit, re-validate as the user fixes.
- Error summary at top for long forms + inline messages + focus moved
  to first error. Success is explicit, not just a redirect.
- Multi-step: progress, back without data loss, save draft for long forms.

## Checklist
- [ ] Total cost visible before payment step
- [ ] Guest path complete
- [ ] Errors inline, data preserved, focus managed
- [ ] Mobile sticky CTA + correct keyboards
- [ ] Confirmation + receipt designed
