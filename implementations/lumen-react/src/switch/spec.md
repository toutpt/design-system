# Switch

Switches immediately enable or disable a setting.

Inspiration: [shadcn/ui Switch](https://ui.shadcn.com/docs/components/switch)
(pill track with a sliding thumb, `role="switch"` on a native checkbox,
label on the trailing edge).

## YAML keys

- `switch` (+ `hover`, `checked`, `disabled`)

## Anatomy and behavior

- Prefer a native `<input type="checkbox" role="switch">` associated with a
  clickable persistent `body-md` label. The visible label may be omitted when
  an `aria-label` provides the accessible name (aria-label-only is valid). The
  checked state is exposed through the native checked state and the switch
  role.
- The track and thumb are distinct shapes: the checked state slides the thumb
  and fills the track, recognizable by position without color. The interactive
  hit target is at least `spacing.target` in both dimensions; the thumb is
  20px.
- Unchecked track uses `outline-strong` on `surface-container`. Checked track
  uses `primary`; checked thumb uses `on-primary`.
- Space toggles the focused switch. Do not add a separate submit action for a
  setting that takes effect immediately.
- Disabled switches expose the disabled state, use disabled tokens, and cannot
  toggle.

## Evidence

Capture the checked example in all four kits as
`screenshots/components/switch/{theme}-checked.png`.
