# Color

All color in UI comes from `colors` tokens. See [theming contract](01-theming-contract.md) for required keys.

## Layers

1. **Surface** — page/window background.  
2. **Surface-container** — cards, sheets, menus.  
3. **Primary** — the emphasized action and selected controls.  
4. **Status** — error, success, warning. Not decorative.

Text on a layer uses the matching `on-*` token.

## Status

| Role | Meaning | Extra cue |
| --- | --- | --- |
| `error` | Blocking / invalid | Icon + helper text |
| `warning` | Risk, not blocking | Icon + text |
| `success` | Completed | Icon optional if text is explicit |

Do not use success green as a second brand color.

## Outlines

- `outline` — default hairline (inputs, cards on reference).  
- `outline-strong` — high-emphasis or high-contrast separation.  
- High-contrast kit: both are black; implementations should increase thickness to 2px.

Whole borders are composed tokens: `borders.outline` (`outline` color), `borders.outline-strong` (`outline-strong` color), `borders.error` (`error` color), and `borders.focus-ring` (`focus-ring` color), each with width and style. Use one `borders.*` token for a border instead of composing color, width, and style at the call site; on web these are the `--lumen-border-*` CSS variables. See `01-theming-contract.md` for the required keys.

## Focus and scrim

- `focus-ring` is for keyboard/spatial focus, not for hover.
- `scrim` dims content behind modals. Content behind remains not interactive.

## Disabled

`disabled-surface` and `disabled-on-surface` only. Do not reduce opacity on an otherwise colored primary button (that fails contrast and theming).

## Contrast workflow

1. Lint `tokens/*.json` (contrast-ratio on labeled pairs).  
2. Manually check icons, borders, and charts.  
3. Repeat on `tokens/dark.json` and `tokens/high-contrast.json`.

## Screenshots

`screenshots/themes/{theme}/color-roles.png` — swatches of every required color key with on-* overlays.
