# Iconography

The token files have no icon token group. Until they do, this file is normative.

## Size

| Context                   | Pixel size |
| ------------------------- | ---------- |
| Inside 44px button / list | 20px       |
| Dense chip                | 16px       |
| Empty state               | 48px       |

Optical padding sits inside `spacing.xs`–`sm`. Hit target remains 44px for icon-only buttons.

## Color

Icons that convey meaning use `on-surface`, `primary`, or status `on-*` tokens — never a one-off hex. Decorative icons may use `on-surface-variant`. Contrast for meaningful icons: 3:1.

## Style

Simple, 2px stroke-like geometric set (platform default icon fonts are allowed if they meet size and contrast: Fluent, Material Symbols, and a web SVG set). Do not mix filled and outlined families in the same toolbar. The shared web SVG set ships as [`@toutpt/lumen-icons`](../icons/) and follows the asset-level rules in [09-icon-assets.md](09-icon-assets.md).

## Accessibility

- Redundant icons next to visible text are decorative.
- Icon-only controls expose a name (tooltip is not enough on touch).
- Do not animate icons in a way that ignores reduced motion.

## Screenshots

`screenshots/components/icons/{theme}-icon-button.png`
