# Banner

Banners communicate a persistent status or important message inline with the
current page.

## YAML keys

- `banner`
- `banner-info`
- `banner-success`
- `banner-warning`
- `banner-error`

## Anatomy and behavior

- Use a region or status container with readable text. Use `role="status"` for
  nonurgent updates and `role="alert"` only for urgent messages that need
  immediate announcement.
- Every status includes a text label and, when useful, a supporting icon.
  Color is never the only cue.
- Base content uses `body-md`, `surface-container`, and `spacing.md` padding.
  Success, warning, and error variants pair their fill with the corresponding
  `on-*` token. Info uses a neutral surface.
- A dismiss control, if provided, is a separately named 44px button. Do not
  move focus unexpectedly when a banner is dismissed.
- Do not repeatedly announce an unchanged banner through a live region.

## Evidence

Capture the status variants in all four kits as
`screenshots/components/banner/{theme}-showcase.png`.
