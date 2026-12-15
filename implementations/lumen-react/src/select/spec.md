# Select

Select lets the user pick one option from a list, triggered by a button.

Inspiration: [shadcn/ui Select](https://ui.shadcn.com/docs/components/base/select)
(trigger button with chevron, popover list with highlighted/checked items,
keyboard navigation, label association).

## YAML keys

- `select` (+ `hover`, `focus`, `disabled`, `error`)

## Anatomy and behavior

- Use a native `<button>` (or a labelled wrapper around a native
  `<select>`-equivalent behavior) as the trigger: `body-md` text, chevron
  icon on the trailing edge, minimum `spacing.target` height and hit area,
  `rounded.md`, `borders.control` on `surface-container` (aligned with
  [Text input](text-input.md)).
- The trigger exposes `aria-haspopup="listbox"`, `aria-expanded`, and is
  programmatically associated with a persistent visible label. The label may be
  omitted when an `aria-label` provides the accessible name (aria-label-only is
  valid); a placeholder is never the only label.
- The option list is a `listbox` (or native `<select>` popup on platforms
  that provide one) with `option` children; the selected option exposes
  `aria-selected="true"` plus a visible check mark — not color alone.
- Keyboard: Enter/Space/ArrowDown opens the list; Arrow keys move the active
  option; Enter selects; Escape closes without changing the value; focus
  returns to the trigger on close. Typeahead moves to matching options.
- Focus uses the 2px `focus-ring` outline on both trigger and active option.
  Hover uses `select-hover`. Disabled uses disabled tokens and cannot open.
- Invalid state sets `aria-invalid="true"` and pairs an error border/text
  with an icon, following [Text input](text-input.md) error rules.
- The chevron is directional and mirrored for RTL.

## Evidence

Capture the open-list example in all four kits as
`screenshots/components/select/{theme}-open.png`.
