# Platform: Web

Map theme files to **CSS custom properties** (or equivalent) generated from `tokens/*.json` (any DTCG exporter, e.g. Style Dictionary, is a starting point; rename to semantic names in this contract if the exporter’s naming differs).

## Requirements

- One `data-lumen-theme` attribute on `html` selects the kit: `data-lumen-theme="<name>"` follows the system color scheme via `prefers-color-scheme`, while `data-lumen-theme="<name>-light"` / `"<name>-dark"` force a mode. Components use `var(--color-primary)`, never hex.
- Use semantic HTML (`button`, `input`, `a`, headings) before ARIA.
- Visible focus via `:focus-visible` with `focus-ring`. Do not remove outlines globally.
- `prefers-reduced-motion: reduce` disables non-essential transitions.
- `prefers-contrast: more` should switch to the high-contrast kit or an equivalent forced-colors stylesheet (`forced-colors: active` must not leave transparent borders).
- Logical properties (`margin-inline`, `inset-inline-start`) for RTL.
- Hit slop: `min-height` / `min-width` 44px on interactive elements.

## Non-requirements

Pixel-identical Fluent or Material widgets. Web may be the OEM “custom” look while still using the same tokens.

## Evidence

Storybook (or equivalent) with theme switcher: reference, dark, high-contrast, oem-warm. Screenshot those four for each story.
