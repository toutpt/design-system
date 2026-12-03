# Radio

Radio buttons select exactly one option from a group.

Inspiration: [shadcn/ui Radio Group](https://ui.shadcn.com/docs/components/radio-group)
(20px round glyph, filled dot when checked, label on the trailing edge,
fieldset + legend group wrapper).

## YAML keys

- `radio` (+ `checked`, `disabled`)

## Anatomy and behavior

- Prefer native `<input type="radio">` elements with a shared `name` and
  associated clickable `body-md` labels. The visible label of an option may be
  omitted when an `aria-label` provides the accessible name (aria-label-only is
  valid).
- The visual glyph is 20px; the interactive hit target is at least
  `spacing.target` in both dimensions.
- Unchecked uses `outline-strong` on `surface-container`. Checked uses
  `primary` with an on-primary dot. The inner dot remains visible so selection
  is not color-only.
- Group choices in a `<fieldset>` with a descriptive `<legend>` (`RadioGroup`);
  the `<legend>` may be omitted when the fieldset carries an `aria-label`.
- Arrow keys move selection within the group; native controls provide this
  behavior. Tab enters and leaves the group.
- Disabled options cannot be selected and use disabled tokens.

## Evidence

Capture the checked example in all four kits as
`screenshots/components/radio/{theme}-checked.png`.
