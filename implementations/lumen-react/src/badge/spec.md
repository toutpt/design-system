# Badge

A badge is a small count/status indicator, typically anchored to another
element (unread count on a nav item, notification dot). It is non-interactive
and presentational.

Inspiration: [shadcn/ui Badge](https://ui.shadcn.com/docs/components/base/badge)
(count pill; here paired with a dot variant and rendered as a plain `<span>`).

## YAML keys

- `badge` (count variant)
- `badge-dot` (dot variant)

## Anatomy and behavior

- Render a non-interactive `<span>`; never a button or link. A badge is not a
  target, so `spacing.target` does not apply.
- `count` (number): when provided and greater than 0, render the number in a
  pill. Counts above 99 display as `99+`. When `count` is omitted or `0`, no
  count is rendered.
- `dot` (boolean): render a small dot instead of a number, for "something new"
  without a count. `count` (> 0) takes precedence when both are provided.
- When neither `count` (> 0) nor `dot` is provided, render nothing.
- Count variant: pill with `error` background and `on-error` foreground (the
  conventional unread pairing), `label-md` font, `rounded.full`,
  `min-inline-size` of `spacing.md` to fit two digits, `spacing.xs` inline
  padding, centered text.
- Dot variant: circle of `spacing.sm` (8px) with `error` background and
  `rounded.full`.

## Accessibility

- The badge has no focus ring and no keyboard path: it is presentational and
  not focusable. Any action associated with what the badge marks lives on the
  anchored element.
- Color is never the only cue: in the count variant the number itself carries
  the state. In the dot variant the dot is a shape cue only — the consumer
  must pair it with adjacent text (e.g. an accessible name on the anchored
  control such as "Messages, 3 unread" / "New activity") so the state is not
  conveyed by color or shape alone.
- The count text is real text content, so assistive technologies announce it
  with the anchored element's context.

## Evidence

Capture the count and dot examples in all four kits as
`screenshots/components/badge/{theme}-count.png` and
`screenshots/components/badge/{theme}-dot.png`.
