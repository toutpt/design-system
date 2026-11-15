# Switch

Switches immediately enable or disable a setting.

## YAML keys

- `switch` (+ `hover`, `checked`, `disabled`)

## Anatomy and behavior

- Prefer a native checkbox with `role="switch"` and an associated persistent
  label. Expose the checked state through native checked state and switch role.
- Track and thumb are distinct shapes: checked state must be recognizable
  without color. The interactive target is at least `spacing.target` by
  `spacing.target`; the thumb is 20px.
- Unchecked track uses a `borders.outline-strong` border on `surface-container`. Checked track
  uses `primary`; checked thumb uses `on-primary`.
- Space toggles the switch. Do not add a separate submit action for a setting
  that takes effect immediately.
- Disabled switches expose disabled state and cannot toggle.

## Evidence

Capture the checked example in `reference`, `dark`, `high-contrast`, and
`oem-warm` kits as
`screenshots/components/switch/{theme}-checked.png`.
