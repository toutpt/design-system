# Radio

Radio buttons select exactly one option from a group.

## YAML keys

- `radio` (+ `checked`, `disabled`)

## Anatomy and behavior

- Prefer native `<input type="radio">` elements with a shared `name` and
  associated clickable `body-md` labels.
- The visual glyph is 20px; the interactive hit target is at least
  `spacing.target` in both dimensions.
- Unchecked uses a `borders.outline-strong` border on `surface-container`. Checked uses
  `primary` with an on-primary dot. The inner dot remains visible so selection
  is not color-only.
- Group choices in a `<fieldset>` with a descriptive `<legend>`.
- Arrow keys move selection within the group; native controls provide this
  behavior. Tab enters and leaves the group.
- Disabled options cannot be selected and use disabled tokens.

## Evidence

Capture the checked example in all four kits as
`screenshots/components/radio/{theme}-checked.png`.
