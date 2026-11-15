# Card

Cards group related content. A card is not interactive unless its contents or
the card itself provide a specific action.

Inspiration: [shadcn/ui Card](https://ui.shadcn.com/docs/components/card)
(semantic container with header/content/footer slots, rounded-lg surface with
a hairline outline, no shadow at rest).

## YAML keys

- `card`

## Anatomy and behavior

- Use a semantic section or article with an appropriate heading when the
  content forms a named region. The React implementation renders a
  `<section>` labelled by its heading (`aria-labelledby`) when `title` is
  provided, with `title`, `children` (content), and `footer` as props slots.
- Use `surface-container`, `on-surface`, `body-md`, `rounded.lg`, and
  `spacing.lg` padding.
- Resting cards use a 1px `outline` and no shadow.
- A whole-card action is one link or button. Do not nest controls in a
  whole-card button or make a noninteractive card look clickable.
- Preserve focus rings of child controls; do not clip focus with overflow.

## Evidence

Capture the card example in all four kits as
`screenshots/components/card/{theme}-showcase.png`.
