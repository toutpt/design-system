# Tooltip

Tooltips offer brief, supplementary information for a control.

Inspiration: [shadcn/ui Tooltip](https://ui.shadcn.com/docs/components/tooltip)
(trigger-anchored popup with `role="tooltip"`, shown on hover/focus, dismissed
with Escape).

## YAML keys

- `tooltip`

## Anatomy and behavior

- Use `role="tooltip"` and associate it with its trigger using
  `aria-describedby`. Do not put interactive content in a tooltip.
- Use inverse-surface/inverse-on-surface colors, `caption`, `rounded.sm`, and
  `spacing.sm` padding.
- Show on hover and keyboard focus; dismiss on Escape. Keep it available long
  enough to read (approximately 1.5 seconds after pointer exit when timed).
- A tooltip never contains an error, required instruction, or information
  available only on hover. Provide an equivalent touch-accessible path.
- Ensure the tooltip is not clipped and that its content remains readable at
  zoom.

## Evidence

Capture the visible example in all four kits as
`screenshots/components/tooltip/{theme}-visible.png`.
