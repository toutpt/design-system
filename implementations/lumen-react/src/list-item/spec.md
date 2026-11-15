# List item

List items provide a compact row for a destination, option, or action.

Inspiration: [shadcn/ui Item](https://ui.shadcn.com/docs/components/item)
(full-row link/button, optional leading media, title + description stack,
trailing slot, hover/selected/disabled states).

## YAML keys

- `list-item` (+ `hover`, `focus`, `disabled`)
- `list-item-selected` (+ `hover`, `focus`)

## Anatomy and behavior

- Use a list (`<ul>` / `<ol>`) containing semantic links or buttons according
  to the action. Do not create a fake clickable `<div>`. `ListItem` renders
  the `<li>` itself and fills it with an `<a>` when `href` is set, otherwise
  a `<button type="button">`; never both roles on one row.
- Minimum row height is `spacing.target`. Leading and trailing icon slots are
  24px and decorative when adjacent text gives the same meaning.
- Use `body-md` and `spacing.md` padding. The optional description uses
  `body-sm` in `on-surface-variant`. Selected items (`list-item-selected`)
  use a tonal surface (`secondary`) plus a start bar or check; high-contrast
  adds a 2px outline or another non-color marker.
- Links navigate; buttons perform actions. Disabled rows use the disabled
  tokens and cannot activate (native `disabled` on buttons; `aria-disabled`
  plus `preventDefault` on links).
- Focus is a visible 2px `focus-ring` outline, inset by `focus-offset` so it
  is never clipped by the list container.
- Mirror start/end slots for RTL while keeping nondirectional icons unchanged.

## Evidence

Capture the selected example in all four kits as
`screenshots/components/list-item/{theme}-selected.png`.
