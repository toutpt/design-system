# @toutpt/lumen-web-themes

## 0.3.0

### Minor Changes

- e5d8765: Add `input-lg`/`input-md` type tokens (label sizes, body weight/line-height) and use `input-lg` for TextInput field text, so single-line controls land exactly on `spacing.target` (32px fine / 44px coarse) and align with buttons.

## 0.2.1

### Patch Changes

- 10f54ed: Fix published tarball missing the generated theme CSS: `themes.css` and `themes/*.css` were declared in `exports` but excluded from the package because they are gitignored build output and the package had no `files` whitelist. Add the whitelist and a `test:pack` check (wired into CI) that fails if any `exports` target is missing from the tarball.

## 0.2.0

### Minor Changes

- 0d4865d: Add composed `borders.*` tokens (DTCG `border` type: color + width + style) to
  every theme token file and generate `--lumen-border-*` CSS variables from
  them (`outline`, `outline-strong`, `error`, `focus-ring`, `none`). The
  variables keep live `var(--*)` references to the color and width tokens, so
  theme switching and high-contrast widths still cascade. Components and
  utilities now use one `--lumen-border-*` variable instead of composing width,
  style, and color at each call site. The flat `outlineWidth` / `focusRingWidth`
  tokens remain and are what the composed tokens reference.
- 9d382bf: Fix missing theme stylesheets: regenerate `themes.css`/`themes/*.css` from `tokens/*.json` (the entry point imported `themes/dark.css` and `themes/reference.css`, which were never generated, leaving every `--lumen-*` variable undefined), treat `tokens/reference.json` as the reference theme so it gets `dark.json` as its dark companion, and replace the stale `./themes/lumen.css` export with `./themes/reference.css` and `./themes/dark.css`. Storybook now builds the themes before starting.
- 7a362b8: CSS themes are now generated from `tokens/*.json` at build time; generated theme CSS is no longer committed to the repository.

## 0.1.1

### Patch Changes

- c4205f4: Add elevation tokens to DESIGN.md and themes.css for consistent z-index management across components. Fix Select dropdown appearing behind modal Dialog by establishing proper z-index hierarchy using semantic elevation tokens: base (0), backdrop (99), modal (100), overlay (200), highest (300), maximum (9999).

## 0.1.0

### Minor Changes

- e2db0a2: Pointer-adaptive spacing: `--lumen-space-*` tokens now default to a compact 2-based rhythm for fine pointers (mouse/trackpad), and an `@media (pointer: coarse)` block restores the original touch rhythm byte-identically. Buttons and other consumers of `var(--lumen-space-*)` resize with no component code change (button 48px on touch, 32px on fine pointers).
