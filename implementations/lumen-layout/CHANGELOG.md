# @toutpt/lumen-layout

## 0.1.4

### Patch Changes

- e126876: Keep generated React icons formatted and resolve layout and table CSS lint errors without changing styling.

## 0.1.3

### Patch Changes

- Updated dependencies [de6c13e]
  - @toutpt/lumen-css-modules@0.3.0

## 0.1.2

### Patch Changes

- Updated dependencies [f2b0b55]
  - @toutpt/lumen-css-modules@0.2.0

## 0.1.1

### Patch Changes

- 0d4865d: Add composed `borders.*` tokens (DTCG `border` type: color + width + style) to
  every theme token file and generate `--lumen-border-*` CSS variables from
  them (`outline`, `outline-strong`, `error`, `focus-ring`, `none`). The
  variables keep live `var(--*)` references to the color and width tokens, so
  theme switching and high-contrast widths still cascade. Components and
  utilities now use one `--lumen-border-*` variable instead of composing width,
  style, and color at each call site. The flat `outlineWidth` / `focusRingWidth`
  tokens remain and are what the composed tokens reference.
- Updated dependencies [0d4865d]
  - @toutpt/lumen-css-modules@0.1.1

## 0.1.0

### Minor Changes

- deb830c: Add `@toutpt/lumen-layout`, a React package exposing an `AppShell` full-page app layout. The layout is always centered and capped by a `maxWidth` prop (default: the `content-max` token). The header bar, side panel, property panel, playground panel (under the main content), and footer are all optional and render whenever their content is provided; below the expanded breakpoint everything stacks in a single column. Built on semantic `--lumen-*` theme tokens with landmark semantics and a skip link.

### Patch Changes

- Updated dependencies [2778cac]
- Updated dependencies [efb55e9]
  - @toutpt/lumen-css-modules@0.1.0
