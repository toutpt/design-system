# Icon button

Icon buttons provide a compact action without a visible text label.

Inspiration: [shadcn/ui Button](https://ui.shadcn.com/docs/components/button)
(icon-only variant: square target, icon child, accessible name via
`aria-label`).

## YAML keys

- `icon-button` (+ `hover`, `pressed`, `disabled`)

## Anatomy and behavior

- Use a native `<button type="button">` with a concise accessible name that
  describes the action. The icon itself is decorative to assistive technology
  (wrapped in an `aria-hidden` container).
- Minimum interactive target is `spacing.target` square; icon glyph is 20px.
  Use `rounded.md` and a `surface-container` fill for the secondary style.
  Variants match Button: `primary` (filled), `secondary` (surface-container
  with a strong outline), `quiet` (no border, default body background with
  the default body text color). The deprecated `tertiary` variant is
  automatically rendered as `quiet`.
- Icon buttons do not shrink when placed in a constrained flex row.
- Space and Enter activate. Show hover and pressed states without using them
  as a substitute for visible keyboard focus (2px `focus-ring` outline offset
  by `spacing.focus-offset`).
- Disabled icon buttons expose the native disabled state, use disabled tokens,
  and cannot activate.
- Loading replaces the icon with a 20px spinner, keeps the accessible name
  and the full target size, sets `aria-busy`, and cannot activate. It uses the
  native `disabled` attribute (same as Button), so a focused button loses
  focus when loading starts. Reduced motion stops the spinner animation; the
  loading state is also conveyed by the spinner shape, not color alone.
- If the action needs clarification, provide a supplementary tooltip, not as
  the accessible name.

## Evidence

Capture the icon-button states in all four kits as
`screenshots/components/icon-button/{theme}-showcase.png`.
