# Divider

A divider is a hairline separator between sections of content. It is purely
presentational and non-interactive.

## YAML keys

- `divider`

## Anatomy and behavior

- Horizontal (the default) renders a native `<hr>`, which carries the
  implicit `role="separator"` with `aria-orientation="horizontal"`.
- Vertical renders a `<div role="separator" aria-orientation="vertical">`.
- The optional `label` prop sets the accessible name via `aria-label`; when
  omitted, the separator is unnamed.
- Horizontal: `border: none`, `block-size: outline-width`,
  `inline-size: 100%`, `margin-block: spacing.sm`,
  `background: colors.divider`.
- Vertical: `border: none`, `inline-size: outline-width`,
  `block-size: 100%`, `background: colors.divider`.
- Non-interactive: not focusable, no hover/pressed state, no keyboard
  handling, not in the tab order. Never use color as the only state cue —
  a divider has no state.

## Evidence

Capture the horizontal and vertical examples in all four kits as
`screenshots/components/divider/{theme}-showcase.png`.
