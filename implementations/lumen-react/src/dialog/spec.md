# Dialog

Dialogs interrupt the current task to request a decision or present focused
content.

Inspiration: [shadcn/ui Dialog](https://ui.shadcn.com/docs/components/dialog)
(native `<dialog>` opened with `showModal()`, composed slots: title,
description, content, actions, and an explicit named dismiss control).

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

## React implementation (`@toutpt/lumen-react`)

- `Dialog` composes the non-customizable native-element wrapper from
  `src/defaults/dialog` and drives it from its `open` / `defaultOpen` /
  `onOpenChange` props via `showModal()` / `close()`. The platform dialog owns
  focus trapping, focus return, and Escape; the component routes Escape
  through `onOpenChange` and suppresses it when `dismissible={false}`. The
  backdrop never dismisses on click. The `size` prop (`"sm" | "md" | "lg" | "xl" |
  "xxl" | "full-inline" | "full-screen"`, default `"md"`) selects the initial
  width and is exposed to CSS as `data-lumen-dialog-size` on the native
  element. `sizeUserControlled` adds the header size buttons (see above).
- Slots: `DialogTitle` (visible `<h2>` heading wired to `aria-labelledby`),
  `DialogDescription` (`aria-describedby` while mounted), `DialogContent`
  (scrollable body), `DialogActions` (end-aligned action row; primary action
  last in reading order), and `DialogClose` (named dismiss control, rendered
  automatically by `Dialog` when dismissible).

## Evidence

Capture the open dialog in all four kits as
`screenshots/components/dialog/{theme}-open.png`.
