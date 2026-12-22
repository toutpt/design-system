# @toutpt/lumen-css-modules

## 0.3.0

### Minor Changes

- de6c13e: Add `inset-{s,m,l,xl}` and negative offset utilities (`-top-*`, `-right-*`, `-bottom-*`, `-left-*`) to the position module for badge and overlay placement.

## 0.2.0

### Minor Changes

- f2b0b55: feat(button): add "quiet" variant (no border, default body background and text color) and deprecate "tertiary", which is automatically rendered as "quiet" on both Button and IconButton. The `tertiary` / `on-tertiary` color tokens are removed from all themes and the theming contract, along with the `bg-tertiary`, `bg-on-tertiary`, `text-tertiary`, and `text-on-tertiary` utility classes.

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

## 0.1.0

### Minor Changes

- efb55e9: Add `@toutpt/lumen-css-modules`, a CSS-modules-only utility package exposed as a JavaScript package. It ships core layout utilities (display, flex, grid, position, margin, padding, sizing, text, font, background, border, radius, overflow, layer) with generic class names, all resolved from the semantic `--lumen-*` theme tokens so utilities follow the active theme and pointer-adaptive spacing.

### Patch Changes

- 2778cac: Phase 2 of the knowledge base: add `lumen doctor` to validate all discovered `lumen.knowledge.json` manifests (schema shape, package-name match, duplicate entities, missing docs). Ship generated knowledge for `@toutpt/lumen-baseui-css` (39 style maps, generated from the `src/index.ts` barrel via `generate:knowledge`), `@toutpt/lumen-css-modules` (18 utility entities), and a Banner entry for `@toutpt/lumen-react`. Each package now packs `lumen.knowledge.json` and its `lumen/` docs, and CI runs `lumen doctor`.
