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
- The 44×26px track holds a 20px thumb with a 3px inset on every adjacent
  edge. Off sits at inline start, on at inline end, mirrored in RTL. The
  interactive hit target is at least `spacing.target` in both dimensions.
- Off uses an `outline-control` fill and `surface-container` thumb. On uses
  `primary` and `on-primary`. Use `shadow.raised` on the enabled thumb and
  `borders.focus-ring` for keyboard focus.
- Slide the thumb with `motion.normal` and change fills with `motion.fast`,
  both using `motion.ease-standard`. Switch instantly with reduced motion.
- Space toggles the focused switch. Do not add a separate submit action for a
  setting that takes effect immediately.
- Disabled switches cannot toggle. Both use `disabled-surface` with a flat
  `disabled-on-surface` thumb and outline. Position still conveys state.

## Evidence

Capture the checked example in all four kits as
`screenshots/components/switch/{theme}-checked.png`.
