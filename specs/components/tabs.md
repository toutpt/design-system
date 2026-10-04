# Tabs

Tabs switch between peer views within the same context.

## YAML keys

- `tabs` (+ `hover`, `focus`, `disabled`)
- `tabs-selected` (+ `hover`, `focus`)

## Anatomy and behavior

- Use a `tablist` with child `tab` elements and associated `tabpanel`
  elements. Give each tab a unique accessible name and link it to its panel
  with `aria-controls`; each panel references its tab with `aria-labelledby`.
- A tab's selected state is exposed with `aria-selected`; only the active panel
  is shown. Use a visible indicator as well as selected text styling.
- Tab targets are at least `spacing.target` high. Labels use `label-lg`.
- Use arrow keys to move through tabs, Home/End to move to the first/last tab,
  and Tab to leave the tablist. For automatic activation, panel content must
  appear without noticeable latency; otherwise activate with Enter or Space.
- Tabs are for peer content, not navigation to a different page (use links for
  that).

## Evidence

Capture the selected tab in all four kits as
`screenshots/components/tabs/{theme}-selected.png`.
