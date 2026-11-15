# Elevation

Token files have an `elevation` group (unitless z-order scale) but no shadow token group. Shadow elevation is specified here; theme files carry the z-order values.

## Reference and OEM warm

| Level | Treatment |
| --- | --- |
| 0 Canvas | `surface` |
| 1 Resting container | `surface-container` + 1px `outline` |
| 2 Overlay (menu, popover) | `surface-container` + scrim optional + 1px `outline-strong` or a single soft shadow tinted from `on-surface` at low opacity |
| 3 Modal | `scrim` + container as level 1–2 |

Do not combine heavy shadow, thick border, and large fill change for the same layer.

## Dark

Prefer outline over shadow. Shadows on dark themes often look like noise. If used, keep blur low and opacity modest.

## High contrast

No shadows. 2px black outline. Scrim ≥ 80% black.

## Implementation note

If a platform requires shadow resources (WinUI `ThemeShadow`, Android `elevation`), map levels 0–3 to platform primitives **and** still draw an outline in high-contrast / forced-colors.
