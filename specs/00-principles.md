# Principles

## Intent

Ship one design **language** with many **skins**. An OEM (or a product line) supplies a theme kit. Applications keep the same layout rules, type roles, and component anatomy. Users can switch validation themes to see whether the product is actually themed.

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
