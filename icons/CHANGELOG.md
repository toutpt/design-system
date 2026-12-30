# @toutpt/lumen-icons

## 0.6.1

### Patch Changes

- e126876: Keep generated React icons formatted and resolve layout and table CSS lint errors without changing styling.

## 0.6.0

### Minor Changes

- 9bd92a8: Add Git workflow icons and refine edit and regenerate icons

## 0.5.0

### Minor Changes

- af4a89d: Add terminal and clear-terminal icons and semantic terminal colors for every theme.

## 0.4.0

### Minor Changes

- a03f265: Add 44 app and agent icons as SVGs and React components, and refine 11 existing glyphs including remove, share and settings.
- 7827e61: Add TypeScript definitions for Vite and React usage (svg URL, ?url, ?react imports) and document them in the README.
- 03111a6: feat(icons): add a `/react` subpath export shipping every icon as a typed React component (e.g. `AddIcon`, `ChevronDownIcon`). Components are generated from the SVG sources by `scripts/generate-react.mjs` and compiled to `lib/` with `tsc`; `react` (>= 18) is a peer dependency. They render the authored 24×24 `currentColor` markup, default to `aria-hidden="true"`, and reject `className`/`style` per the lumen customization rules.

### Patch Changes

- 8c38593: Validate brand permissions before packaging SVGs and React exports. Keep unapproved marks out of the package and document the generic AiIcon fallback.

## 0.3.0

### Minor Changes

- 0c836d7: Add four new core components to `@toutpt/lumen-react` — `Avatar`, `Badge`,
  `Divider`, and `EmptyState` — each with a colocated spec, and 13 new monoline
  icons to `@toutpt/lumen-icons` (`inbox`, `send`, `reply`, `reply-all`,
  `forward`, `archive`, `attachment`, `label`, `draft`, `spam`, `print`,
  `mail-open`, `arrow-left`). They power the new Vesper webmail demo story in
  the `@toutpt/web` storybook.

## 0.2.0

### Minor Changes

- b0b31fe: Add `AccordionPanel` (IDE side-panel accordion section with chevron header, badge, and actions slot) and `TreeItem` (tree row with chevron disclosure, depth indentation, and selected state) to `@toutpt/lumen-react`, plus a `ChevronIcon` wrapper; showcased in the `AppShell` story side panel. Add `chevron-right.svg` and `chevron-down.svg` disclosure assets to `@toutpt/lumen-icons`.

## 0.1.0

### Minor Changes

- 3313a7a: Add `@toutpt/lumen-icons`, the shared monoline SVG icon set of the design system. One standalone `currentColor` file per icon on a `24 × 24` canvas (`add.svg`, `user.svg`, …), authored and named per the rules in `specs/09-icon-assets.md`.
