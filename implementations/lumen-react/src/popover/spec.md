# Popover

A popover is a trigger-anchored floating panel that can contain interactive
content (unlike a tooltip, which is read-only).

Inspiration: [shadcn/ui Popover](https://ui.shadcn.com/docs/components/popover)
(trigger-anchored floating panel, dismissible with Escape and outside click).

## YAML keys

- `popover`

## Anatomy and behavior

- Use Base UI popover primitives: Root, Trigger, Portal, Positioner, Popup.
- Dismissible with Escape and outside click (handled by Base UI).
- Unlike a tooltip, a popover CAN contain interactive content (buttons, links,
  form fields).
- Use surface-container/on-surface colors, `rounded.md`, `spacing.md` padding,
  and an overlay elevation.
- z-index above tooltip (1001 vs 1000) so popovers stack above tooltips.
- Default placement is "bottom".

## Evidence

Capture the visible example in all four kits as
`screenshots/components/popover/{theme}-visible.png`.
