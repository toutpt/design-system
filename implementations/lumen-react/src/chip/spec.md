# Chip

Choice chips toggle filters or selections. Input chips with a dismiss action
are not yet specified.

Inspiration: [shadcn/ui Badge](https://ui.shadcn.com/docs/components/base/badge)
(pill-shaped toggle with a filled selected variant; here selection also
exposes `aria-pressed` on a native button and pairs the primary fill with a
visible check mark).

## YAML keys

- `chip` (+ `hover`, `focus`, `disabled`)
- `chip-selected` (+ `hover`, `focus`)

## Anatomy and behavior

- Use a native `<button type="button">` for a toggle chip and expose state with
  `aria-pressed`.
- The visible pill is 32px high; its hit target is at least
  `spacing.target` high. Maintain at least 8px between adjacent targets.
- Chips do not shrink in constrained flex rows, preserving the label and pill
  shape; allow the row to wrap or scroll when space is limited.
- Labels use `label-md`. Selected chips use primary/on-primary and must also
  expose selected state semantically.
- Space and Enter toggle the chip. A group of chips may allow multiple
  selections unless the product behavior specifies single selection.
- A dismiss action on an input chip is a separate 44px target, not a nested
  button.

## Evidence

Capture the selected example in all four kits as
`screenshots/components/chip/{theme}-selected.png`.
