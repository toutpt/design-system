# Elevation

Token files have an `elevation` group (unitless z-order scale) and a `shadow` group (box-shadow composites, `$type: "shadow"`). The two are separate axes: `elevation.*` orders layers in z, `shadow.*` gives a layer visual depth. This spec maps visual levels to the `shadow.*` keys; theme files carry both the z-order and the shadow values.

Keep the `elevation.*` scale: `base` for page content, `backdrop` for scrims, `modal` for dialogs and `overlay` for floating UI above them. Reserve `highest` and `maximum` for exceptional top layers. Visual levels below are not z-index values.

## Corner radius

Use `rounded.none` for flush edges, `sm` for small details, `md` for controls, `lg` for cards and `xl` for large panels. Reserve `full` for pills and circles. Radius describes shape, not stacking order.

## Shadow token keys

| Key              | Used at level                                                         | Web CSS variable         |
| ---------------- | --------------------------------------------------------------------- | ------------------------ |
| `shadow.raised`  | 1 Resting container (when a shadow is preferred over the 1px outline) | `--lumen-shadow-raised`  |
| `shadow.overlay` | 2 Overlay (menu, popover)                                             | `--lumen-shadow-overlay` |
| `shadow.modal`   | 3 Modal container                                                     | `--lumen-shadow-modal`   |

Shadow color is a hex8 literal: tinted from the theme's `on-surface` at low opacity in light themes (same pattern as `colors.scrim`), and pure black matching `colors.scrim` in the dark theme, so each theme controls tint and strength. `tokens/high-contrast.json` zeroes all offsets/blur and uses a transparent color.

## Reference and OEM warm

| Level                     | Treatment                                                                       |
| ------------------------- | ------------------------------------------------------------------------------- |
| 0 Canvas                  | `surface`                                                                       |
| 1 Resting container       | `surface-container` + 1px `outline`                                             |
| 2 Overlay (menu, popover) | `surface-raised` with `borders.outline-strong` or `shadow.overlay`              |
| 3 Modal                   | `scrim` behind `surface-raised` with `borders.outline-strong` or `shadow.modal` |

Do not combine heavy shadow, thick border, and large fill change for the same layer.

## Dark

Prefer outline over shadow. Shadows on dark themes often look like noise. If used, keep blur low and opacity modest.

## High contrast

No shadows. 2px black outline. Scrim ≥ 80% black.

## Implementation note

If a platform requires shadow resources (WinUI `ThemeShadow`, Android `elevation`), map levels 0–3 to platform primitives **and** still draw an outline in high-contrast / forced-colors.
