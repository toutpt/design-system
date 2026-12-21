# StatusDot

A status dot is a small colored circle that indicates a state: green for
online, red for alert, blue for new, amber for warning. It is non-interactive
and presentational, typically anchored to another element (an avatar, a nav
item, an icon button) with the `-top-*` / `-right-*` position utilities.

## YAML keys

- `status-dot`

## Anatomy and behavior

- Render a non-interactive `<span>`; never a button or link. It is not a
  target, so `spacing.target` does not apply.
- `variant` (`success` | `alert` | `info` | `warning`, default `info`) picks the
  fill: `success` → `success`, `alert` → `error`, `info` → `info`,
  `warning` → `warning`.
- Circle of `spacing.sm` (8px), `rounded.full`, background from the variant's
  semantic color. No hex values in the implementation.
- `label` (string, optional): accessible name of the state.

## Accessibility

- Color is never the only cue. The dot is a shape cue only, so the state must
  also be conveyed by text: either `label` (renders `role="img"` with
  `aria-label`, e.g. "Online") or adjacent visible text / an accessible name on
  the anchored control.
- Without `label` the dot is decorative (`aria-hidden`) and carries no cue of
  its own. This is only valid when visible adjacent text names the state
  (`<StatusDot /> Online`); a dot with neither `label` nor adjacent text is a
  misuse. This is not enforced by the component.
- No focus ring and no keyboard path: it is not focusable.

## Evidence

Capture all four variants in all four kits as
`screenshots/components/status-dot/{theme}-variants.png`.
