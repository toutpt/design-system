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
  `modal-md` 560px default, `modal-lg` 800px), applied as `inline-size` (width in horizontal-tb); the dialog
  never exceeds its token and is capped at the viewport minus the page
  `margin` on narrow screens.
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
