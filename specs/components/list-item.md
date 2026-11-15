# List item

List items provide a compact row for a destination, option, or action.

## YAML keys

- `list-item` (+ `hover`, `focus`, `disabled`)
- `list-item-selected` (+ `hover`, `focus`)

## Anatomy and behavior

- Use a list (`<ul>` / `<ol>`) containing semantic links or buttons according
  to the action. Do not create a fake clickable `<div>`.
- Minimum row height is `spacing.target`. Leading and trailing icon slots are
  24px and decorative when adjacent text gives the same meaning.
- Use `body-md` and `spacing.md` padding. Selected items use a tonal surface
  plus a start bar or check; high-contrast adds a 2px `borders.outline` (2px
  width there) or another non-color marker.
- Links navigate; buttons perform actions. Do not put both roles on one row.
- Mirror start/end slots for RTL while keeping nondirectional icons unchanged.

## Evidence

Capture the selected example in all four kits as
`screenshots/components/list-item/{theme}-selected.png`.
