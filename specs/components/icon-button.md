# Icon button

Icon buttons provide a compact action without a visible text label.

## YAML keys

- `icon-button` (+ `hover`, `pressed`, `disabled`)

## Anatomy and behavior

- Use a native `<button type="button">` with a concise accessible name that
  describes the action. The icon itself is decorative to assistive technology.
- Minimum interactive target is `spacing.target` square; icon glyph is 20px.
  Use `rounded.md` and a surface-container fill for the secondary style.
- Space and Enter activate. Show hover and pressed states without using them
  as a substitute for visible keyboard focus.
- Disabled icon buttons expose native disabled state and cannot activate.
- Loading replaces the icon with a spinner, keeps the accessible name and the
  full target size, sets `aria-busy`, and cannot activate.
- If the action needs clarification, provide a supplementary tooltip, not as
  the accessible name.

## Evidence

Capture the icon-button states in all four kits as
`screenshots/components/icon-button/{theme}-showcase.png`.
