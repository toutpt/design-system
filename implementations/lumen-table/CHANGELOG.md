# @toutpt/lumen-table

## 0.1.2

### Patch Changes

- e126876: Keep generated React icons formatted and resolve layout and table CSS lint errors without changing styling.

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
