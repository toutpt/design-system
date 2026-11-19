# Button group and toolbar

A button group visually joins related buttons into a single segmented
control; a button toolbar combines several groups with spacing. Inspiration:
Bootstrap `.btn-group` / `.btn-toolbar`.

Platform-neutral spec: [specs/components/button-group.md](../../../../specs/components/button-group.md)

## YAML keys

- Reuses the [button](../button/spec.md) keys (`button-primary`,
  `button-secondary`, `button-tertiary` and their states). Button groups
  introduce **no new color or border tokens**; the focus ring pulls inside the
  button via the negated `spacing.focus-offset` token.

## Anatomy and behavior

- `ButtonGroup` renders a `role="group"` container with a **required**
  `label` prop mapped to `aria-label`. Children are `Button` elements.
- Adjacent buttons in a group have **no gap** and **merged (single) borders**
  between them (negative inline-start margin of one `outline-width`).
  Only the first button's leading corners and the last button's trailing
  corners are rounded (`rounded.md`); inner corners are square. Logical
  (inline-start/inline-end) properties make border merging and corner
  rounding mirror correctly in RTL.
- Focus inside a group: the focused button draws its focus ring **inside its
  own box** using `outline-offset: calc(-1 * var(--lumen-space-focus-offset))`
  (2px reference/dark, 4px high-contrast), so the 2px `focus-ring` outline is
  never clipped by the flush adjacent button. The focused button gets
  `z-index: 1` so its ring is painted above its neighbors. No padding is
  added between grouped buttons. The standalone `Button` focus behavior is
  unchanged outside a group.
- `ButtonToolbar` renders a `role="toolbar"` container with a **required**
  `label` prop mapped to `aria-label`, holding `ButtonGroup`s separated by
  `spacing.md` (8px).
- Every button in a group remains a normal tab stop in reading order; neither
  container adds keyboard interaction of its own.
- Horizontal groups only; no contextual-color group variants, no split
  buttons, no className/style passthrough.

## React implementation notes

- Two flat components, `ButtonGroup` (`label: string`, `children`) and
  `ButtonToolbar` (`label: string`, `children`), both with
  `className?: never; style?: never;`. Exported from `./button-group` and
  re-exported from the package root.
- Styling lives entirely in `button-group.module.css`. Because the composed
  `Button` exposes no className, child buttons are targeted through their
  `data-variant` attribute (`.Group > :global(button[data-variant])`); the
  group-scoped focus rule (specificity 0-3-1) overrides the standalone
  button focus rule (0-2-1) only inside a group.
- All visual values come from semantic tokens; no hex colors, font sizes, or
  radii in component code.

## Evidence

Capture a default group and a keyboard-focused button inside a group in all
four kits as `screenshots/components/button-group/{theme}-default.png` and
`{theme}-focus.png`.
