# Avatar

An avatar shows a person's identity as a circle: the person's image when a
source is provided, otherwise 1–2 initials derived from the person's name.
Avatars are purely presentational and never interactive.

## YAML keys

- `avatar` (+ `sm`, `md`, `lg` sizes)

## Anatomy and behavior

- Render a `<span role="img">` as the circular container. It is not a button,
  link, or any other interactive element; it takes no focus and has no
  hover/pressed/disabled states.
- When `src` is provided, render an `<img>` inside the container, clipped by
  the circle (`overflow: hidden`). The `<img>` itself is decorative
  (`alt=""`, `aria-hidden`) because the container carries the accessible name.
- Otherwise render initials derived from `name`: the uppercase first letters
  of the first and last word (a single-word name yields one initial). The
  initials are `aria-hidden`; the container's `aria-label` is the label.
- Accessible name: when `src` is set, the `alt` text (falling back to `name`
  when `alt` is omitted or empty); otherwise `name`. When the person is
  already named by adjacent visible text, consumers may render the avatar
  purely decorative, but the component always exposes `role="img"` plus an
  `aria-label`.
- Container: `rounded.full`, `secondary` fill with `on-secondary` foreground
  (the theming contract defines no `surface-container-highest`), flex-centered,
  `overflow: hidden`.
- Sizes map to spacing tokens: `sm` = `space.lg` (24px), `md` = `space.xl`
  (32px, default), `lg` = `space.2xl` (48px). Initials use label/body font
  roles scaled per size (`label-md` / `label-lg` / `title-md`).

## States

- None. The avatar has no interactive states; it is not focusable.

## Accessibility

- `role="img"` with an `aria-label` gives the avatar an accessible name in
  the accessibility tree; the inner image or initials are hidden from AT to
  avoid double announcement.
- Foreground/background pair is `on-secondary` on `secondary`, which the
  token-level contrast lint checks at 4.5:1 on reference and dark themes.
- Not interactive, so no keyboard path or focus ring applies; adjacent
  interactive targets still keep `spacing.target` sizing and ≥ `space.md`
  gaps.

## Evidence

Capture the initials and image examples in all four kits as
`screenshots/components/avatar/{theme}-initials.png` and
`screenshots/components/avatar/{theme}-image.png`.
