# Button

Buttons trigger an action in the current context. Use links for navigation and
do not nest interactive elements inside a button.

Inspiration: [shadcn/ui button](https://ui.shadcn.com/docs/components/button)
(primary/secondary/quiet variants, optional leading icon, loading spinner
that replaces the label).

## YAML keys

- `button-primary` (+ `hover`, `active`, `pressed`, `focus`, `disabled`)
- `button-secondary` (+ `hover`, `disabled`)
- `button-quiet` (+ `hover`, `disabled`)
- `button-primary-destructive` (+ `hover`, `active`, `pressed`, `disabled`)
- `button-secondary-destructive` (+ `hover`, `disabled`)

## Anatomy and behavior

- Use a native `<button>` with a nonempty visible label in `label-lg`.
- Default variant is `secondary`. Primary is the single highest-priority
  action in a region. Secondary uses the container surface with a strong
  outline; quiet has no border and uses the default body background (`surface`)
  with the default body text color (`on-surface`). The deprecated `tertiary`
  variant is automatically rendered as `quiet`.
- Destructive actions (e.g. deleting an element) use the `error` color family
  through dedicated variants, never by recoloring `primary`:
  `primary-destructive` is a filled `error` button (`on-error` label, `error-hover`
  / `error-pressed` states) for a deletion that is the main action of a region;
  `secondary-destructive` uses the container surface with an `error` outline and
  `error` label for a deletion that is one possible action among others.
- Minimum target is `spacing.target`; shape is `rounded.md`. Button height is
  pointer-adaptive on web: **48px on coarse pointers** (touch) and **32px on
  fine pointers** (mouse/trackpad), with no component code change — height
  follows `spacing.target` and `spacing.md` padding.
- Buttons do not shrink when placed in a constrained flex row; let the
  container wrap or scroll rather than compressing the action.
- An optional leading icon is 20px and decorative when the label already
  conveys the action. Icon-only actions use [Icon button](icon-button.md).
- Space and Enter activate. Pointer down shows pressed; keyboard navigation
  retains the visible focus ring.
- Keyboard focus draws a 5px auto `focus-ring` outline **inside** the button
  (`outline-offset: calc(-1 * var(--lumen-space-focus-offset))`, −2px), so
  the button keeps its size and the ring is not clipped when buttons sit
  flush together in a button group.
- Disabled buttons use disabled tokens and do not activate. Loading replaces
  the label with progress while retaining an accessible name and target size.
- Do not recolor the primary button to indicate a destructive action; use the
  `*-destructive` variants instead.

## Evidence

Capture the button examples in all four kits as
`screenshots/components/button/{theme}-showcase-{pointer}.png` where
`{pointer}` is `fine` or `coarse` (button height differs by pointer mode).
`screenshots/` is not committed; keep captures alongside the review that
references them.
