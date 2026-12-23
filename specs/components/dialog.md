# Dialog

Dialogs interrupt the current task to request a decision or present focused
content.

## YAML keys

- `dialog`

## Anatomy and behavior

- On the web, prefer native `<dialog>` opened modally with `showModal()`.
  Associate a visible heading with the dialog using `aria-labelledby`; provide
  `aria-describedby` when concise descriptive text is present.
- Use surface-container/on-surface, `body-md`, `rounded.lg`, and
  `spacing.lg` padding. Modal backdrop uses `scrim`.
- Width comes from the `container.modal-*` tokens (`modal-sm` 400px,
  `modal-md` 560px default, `modal-lg` 800px, `modal-xl` 1024px, `modal-xxl`
  1280px), applied as `inline-size` (width in horizontal-tb); the dialog
  never exceeds its token and is capped at the viewport minus the page
  `margin` on narrow screens. `full-inline` fills the viewport width and
  `full-screen` fills width and height, both with a `spacing.md` inset that
  drops to zero (square corners) below 600px (compact).
- With `sizeUserControlled`, decrease/increase icon buttons in the header
  step through `sm, md, lg, xl, xxl, full-inline, full-screen` one preset at
  a time, never skipping presets that render at equal widths. The button at
  an endpoint is disabled (focus moves to the other button), the size resets
  to the `size` prop each time the dialog opens, and the dismiss control stays
  last in the header.
- Move focus into the dialog when opened, keep Tab navigation within it, and
  return focus to the invoking control when closed.
- Escape closes a dismissible dialog. Provide an explicit, named dismiss
  control. Do not make important confirmation actions dismissible only by
  clicking the backdrop.
- Place the primary action last in reading order (right in LTR) and offer one
  primary action per dialog.
- Avoid dialogs for nonessential information; do not nest dialogs.

## Evidence

Capture the open dialog in all four kits as
`screenshots/components/dialog/{theme}-open.png`.
