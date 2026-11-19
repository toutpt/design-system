# Button group and toolbar

A button group visually joins related buttons into a single segmented
control; a button toolbar combines several groups with spacing. Inspiration:
Bootstrap `.btn-group` / `.btn-toolbar`.

## YAML keys

- Reuses the [button](button.md) keys (`button-primary`, `button-secondary`,
  `button-tertiary` and their states). Button groups introduce **no new color
  or border tokens**; the focus ring pulls inside the button via the negated
  `spacing.focus-offset` token.

## Anatomy and behavior

- A button group is a container with `role="group"` and a **required**
  accessible name (`aria-label`) describing the grouped action set (e.g.
  "Text alignment"). Children are buttons.
- Adjacent buttons in a group have **no gap** and **merged (single) borders**
  between them — double borders collapse to one `outline-width` line. Only
  the first button's leading corners and the last button's trailing corners
  are rounded (`rounded.md`); inner corners are square. Use logical
  (inline-start/inline-end) properties so border merging and corner rounding
  mirror correctly in RTL.
- Focus inside a group: the focused button draws its focus ring **inside its
  own box** using a negative outline offset
  (`outline-offset: calc(-1 * spacing.focus-offset)`), so the 2px
  `borders.focus-ring` outline stays fully visible and is not clipped by the
  flush adjacent button. No padding is added between grouped buttons. Raise
  the focused button above its neighbors so the ring is never painted over.
- Horizontal groups only in this iteration; no contextual-color group
  variants and no split buttons.
- A button toolbar is a container with `role="toolbar"` and a **required**
  accessible name (`aria-label`). It holds button groups separated by
  `spacing.md` (8px) or larger — never `spacing.sm` — because adjacent
  targets below `spacing.target` need at least 8px between them
  (`02-accessibility.md`).
- Every button in a group remains a normal tab stop in reading order; the
  group adds no keyboard interaction of its own.

## Evidence

Capture a default group and a keyboard-focused button inside a group in all
four kits as `screenshots/components/button-group/{theme}-default.png` and
`{theme}-focus.png`.
