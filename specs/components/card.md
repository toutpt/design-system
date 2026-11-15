# Card

Cards group related content. A card is not interactive unless its contents or
the card itself provide a specific action.

## YAML keys

- `card`

## Anatomy and behavior

- Use a semantic section or article with an appropriate heading when the
  content forms a named region.
- Use `surface-container`, `on-surface`, `body-md`, `rounded.lg`, and
  `spacing.lg` padding.
- Resting cards use a `borders.outline` border and no shadow.
- A whole-card action is one link or button. Do not nest controls in a
  whole-card button or make a noninteractive card look clickable.
- Preserve focus rings of child controls; do not clip focus with overflow.

## Evidence

Capture the card example in all four kits as
`screenshots/components/card/{theme}-showcase.png`.
