# Panel

Panels group related content into a titled container with a visually distinct
heading band separated from the body by a border. A panel is not interactive
unless its contents provide a specific action.

## YAML keys

- `panel`
- `panel-heading`
- `panel-title`
- `panel-body`

## Anatomy and behavior

- Use a semantic section or article with an appropriate heading when the
  content forms a named region. The React implementation renders a `<section>`
  labelled by its title (`aria-labelledby`) when `title` is provided, with
  `heading`, `title`, and `children` (body) as props slots.
- The heading band is visually separated from the body by a `borders.outline`
  divider. Any heading level (`h1`–`h6`) placed inside the heading band has its
  font size normalized by the heading band's `title-md` typography.
- Links placed inside the heading/title use the `primary` link color.
- Use `surface-container`, `on-surface`, `body-md`, `rounded.lg`, and
  `spacing.lg` padding for the body; the heading band uses `spacing.md`
  vertical padding and `title-md` typography.
- Resting panels use a 1px `outline` border and no shadow.
- A whole-panel action is one link or button. Do not nest controls in a
  whole-panel button or make a noninteractive panel look clickable.
- Preserve focus rings of child controls; do not clip focus with overflow.

## Evidence

Capture the panel with and without title in all four kits as
`screenshots/components/panel/{theme}-showcase.png`.
