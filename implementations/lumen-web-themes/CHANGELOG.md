# @toutpt/lumen-web-themes

## 0.1.1

### Patch Changes

- c4205f4: Add elevation tokens to DESIGN.md and themes.css for consistent z-index management across components. Fix Select dropdown appearing behind modal Dialog by establishing proper z-index hierarchy using semantic elevation tokens: base (0), backdrop (99), modal (100), overlay (200), highest (300), maximum (9999).

## 0.1.0

### Minor Changes

- e2db0a2: Pointer-adaptive spacing: `--lumen-space-*` tokens now default to a compact 2-based rhythm for fine pointers (mouse/trackpad), and an `@media (pointer: coarse)` block restores the original touch rhythm byte-identically. Buttons and other consumers of `var(--lumen-space-*)` resize with no component code change (button 48px on touch, 32px on fine pointers).
