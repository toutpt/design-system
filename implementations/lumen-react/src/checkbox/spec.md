# Checkbox

Checkboxes select any number of independent options.

Inspiration: [shadcn/ui Checkbox](https://ui.shadcn.com/docs/components/base/checkbox)
(20px rounded-sm box, animated check indicator, indeterminate dash state,
label on the trailing edge).

## YAML keys

- `checkbox` (+ `checked`, `disabled`)

## Anatomy and behavior

- Prefer a native `<input type="checkbox">` associated with a clickable
  `body-md` label. The visible label may be omitted when an `aria-label`
  provides the accessible name (aria-label-only is valid).
- The check mark and mixed-state dash share the 20px square input bounds;
  the interactive hit target is at least
  `spacing.target` in both dimensions.
- Unchecked uses `outline-strong` on `surface-container`. Checked uses
  `primary` with an on-primary check mark. A visible check shape is required;
  color alone does not convey selection.
- Space toggles the focused checkbox. Disabled state uses disabled tokens and
  cannot be toggled.
- Group related options in a `<fieldset>` with a `<legend>`.

## Evidence

Capture the checked example in all four kits as
`screenshots/components/checkbox/{theme}-checked.png`.
