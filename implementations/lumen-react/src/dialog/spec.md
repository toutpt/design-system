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
  backdrop never dismisses on click.
- Slots: `DialogTitle` (visible `<h2>` heading wired to `aria-labelledby`),
  `DialogDescription` (`aria-describedby` while mounted), `DialogContent`
  (scrollable body), `DialogActions` (end-aligned action row; primary action
  last in reading order), and `DialogClose` (named dismiss control, rendered
  automatically by `Dialog` when dismissible).

## Evidence

Capture the open dialog in all four kits as
`screenshots/components/dialog/{theme}-open.png`.
