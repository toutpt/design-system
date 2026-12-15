# Principles

## Intent

Ship one design **language** with many **skins**. An OEM (or a product line) supplies a theme kit. Applications keep the same layout rules, type roles, and component anatomy. Users can switch validation themes to see whether the product is actually themed.

## Baseline and direction

The original `outline` against `surface-container` gave field boundaries only 1.65:1 contrast in reference, 1.73:1 in dark and 1.49:1 in OEM warm. All fall short of the [3:1 requirement](02-accessibility.md#color-and-contrast) when the boundary identifies the field. Use `borders.control` for fields and reserve `borders.divider` for decorative separation.

Aim for a **quiet, precise, content-first** interface. Group content with space and aligned type before adding borders or shadows. Keep it **responsive** by adapting controls without compressing reading space. Make interactions **trustworthy** with visible focus, immediate feedback and explicit selection and error cues.

## Goals

1. **Specify once, implement many times** — web, native Windows, native Android first; other platforms follow the same tokens.
2. **OEM themable** — no brand locked into components. Theme = data.
3. **Accessible by default** — WCAG 2.2 Level AA on reference and dark; `tokens/high-contrast.json` as a stress test. Platform assistive tech must work.
4. **Agent-readable** — the `tokens/` directory plus this folder. Screenshots are evidence, not the only spec.
5. **Quality is enforceable** — lint token files, screenshot all themes, reject hardcoded values.

## Non-goals

- A pixel-identical look on every OS. Native conventions (title bar, back gesture, context menus) stay native.
- Replacing Figma for marketing exploration. This repo is the contract for engineering and agents.
- A complete component catalog on day one. Grow atoms in `tokens/*.json` and `07-components.md` together.

## Layering

```
Theme token file (`tokens/<name>.json`)  values: color, typeface, radius
        ↓
Shared specs              names, rhythm, a11y, anatomy
        ↓
Platform mapping          CSS variables, ResourceDictionary, Compose/XML
        ↓
App chrome                screens that only compose components
```

Apps must not skip layers (for example picking a one-off hex in a screen).

## Name

The reference brand name **Lumen** is a placeholder shell. OEMs rename `name` in their kit; they do not rename token keys.
