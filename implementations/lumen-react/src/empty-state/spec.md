# EmptyState

Empty states are placeholders shown when a region has no content to display
(for example "select a conversation" in an empty pane).

## YAML keys

- `empty-state`
- `empty-state-icon`
- `empty-state-title`
- `empty-state-description`
- `empty-state-action`

## Anatomy and behavior

- Use a semantic `<section>` labelled by its heading (`aria-labelledby`) so
  the placeholder forms a named region. The React implementation renders the
  `title` as an `<h2>`; place the component so the heading level fits the
  surrounding outline.
- Slots: optional `icon`, required `title`, `children` (description), and
  optional `action`.
- Layout is a centered column: `spacing.3xl` padding, `spacing.lg` gap,
  `align-items: center`, `text-align: center`.
- The icon is a 48px glyph (`spacing.2xl`) in `primary`. It is decorative —
  redundant with the visible title and description — so it is `aria-hidden`.
- The title uses `headline-sm` in `on-surface`; the description uses `body-md`
  in `on-surface-variant`.
- The `action` slot holds a real link or button (for example a Button); the
  empty state itself is a presentational region — not interactive, no focus
  ring of its own, no pointer affordance, and never a fake clickable `<div>`.

## States

- Resting only. There are no hover, pressed, selected, or disabled states:
  the container is not interactive. Interactive children (the action slot)
  carry their own states.

## Accessibility

- The decorative icon is hidden from assistive technology (`aria-hidden`);
  the title and description carry the meaning in text, so color is never the
  only cue.
- The section's accessible name comes from its heading via `aria-labelledby`.
- Keyboard path: none for the container; any action in the `action` slot is
  a native control with its own visible focus ring and ≥ `spacing.target`
  hit area.
- Contrast: `on-surface` and `on-surface-variant` text on the surrounding
  surface, and `primary` icon, must hold 4.5:1 (text) / 3:1 (graphical
  object) in reference and dark themes.

## Evidence

Capture the default example in all four kits as
`screenshots/components/empty-state/{theme}-showcase.png`.
