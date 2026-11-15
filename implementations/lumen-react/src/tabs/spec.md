# Tabs

Tabs switch between peer views within the same context.

Inspiration: [shadcn/ui Tabs](https://ui.shadcn.com/docs/components/tabs)
(tablist with roving-tabindex tab buttons, underline indicator on the selected
tab, arrow-key/Home/End navigation with wrap, linked tabpanel regions).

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

## React implementation notes

- Compound API: `Tabs` (root, owns the selected value — controlled via `value`
  or uncontrolled via `defaultValue`, auto-selecting the first tab when
  neither is given), `TabList` (the `role="tablist"` landmark, needs an
  accessible `label`), `Tab` (`role="tab"` button, roving tabindex), and
  `TabPanel` (`role="tabpanel"`, hidden unless selected).
- Keyboard: ArrowLeft/ArrowRight (and ArrowUp/ArrowDown) move between tabs with
  wrap, Home/End jump to the first/last tab, disabled tabs are skipped, and
  activation is automatic (focus selects). ArrowLeft/ArrowRight swap direction
  in RTL. Tab leaves the tablist naturally via roving tabindex.
- The selected tab shows a primary indicator bar in addition to stronger
  `on-surface` text; unselected tabs use `on-surface-variant` on transparent,
  hovering to `surface`.

## Evidence

Capture the selected tab in all four kits as
`screenshots/components/tabs/{theme}-selected.png`.
