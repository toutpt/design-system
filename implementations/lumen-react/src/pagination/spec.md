# Pagination

Pagination moves through pages within one result set.

Inspiration: [shadcn/ui Pagination](https://ui.shadcn.com/docs/components/base/pagination)
(nav landmark, previous/next with labelled chevrons, numbered items with
`aria-current="page"` on the current one).

## YAML keys

- `pagination` (+ `hover`, `focus`)
- `pagination-current`
- `pagination-disabled`

## Anatomy and behavior

- Wrap page controls in a navigation landmark with an accessible name such as
  "Pagination". Use native buttons for in-place page changes and links when
  each page has a stable URL.
- Each numbered control has an accessible name that includes its page number.
  Mark the current page with `aria-current="page"` and a visual shape or
  outline in addition to color.
- Controls have minimum 44px hit targets and at least 8px spacing. Previous
  and next controls have explicit accessible names; directional icons are
  mirrored for RTL.
- Disabled previous/next controls cannot activate. Do not make every page a
  live region update; announce the updated result range when appropriate.
- At narrow widths, retain access to the current page, previous/next, and a
  usable route to other pages instead of clipping essential controls.

## Evidence

Capture the current-page example in all four kits as
`screenshots/components/pagination/{theme}-current.png`.
