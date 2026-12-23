# Web themes

Each theme ships as its own CSS file under `themes/`, with font faces bundled via `@fontsource/*` imports. The reference file includes both light and dark modes:

```css
@import "@toutpt/lumen-web-themes/themes/reference.css";
/* or the full set: */
@import "@toutpt/lumen-web-themes/themes.css";
```

Apply a theme by setting `data-lumen-theme` on the document (or any subtree):

```html
<html data-lumen-theme="reference">
  <!-- follows the system color scheme -->
  <html data-lumen-theme="reference-light">
    <!-- forced light -->
    <html data-lumen-theme="reference-dark">
      <!-- forced dark -->
```

Only themes with a dark companion support automatic switching and the `-dark` suffix.

| Export                       | Theme file                 | Fonts bundled                                  |
| ---------------------------- | -------------------------- | ---------------------------------------------- |
| `./themes.css`               | all of the below           | all                                            |
| `./themes/reference.css`     | `themes/reference.css`     | Sora, Inter, JetBrains Mono                    |
| `./themes/dark.css`          | `themes/dark.css`          | Sora, Inter, JetBrains Mono                    |
| `./themes/high-contrast.css` | `themes/high-contrast.css` | Sora, Inter, JetBrains Mono                    |
| `./themes/oem-warm.css`      | `themes/oem-warm.css`      | Source Serif 4, Source Sans 3, Source Code Pro |

Each theme imports its own fonts and `themes/_base.css` (shared elevation tokens). This base file is private; don't import it directly.

Font packages (`@fontsource/*`) are regular `dependencies` of this package, so `pnpm install` / `npm install` fetches the `@font-face` files together with the theme.

## Validation themes

Each OEM or mode is a complete DTCG token table in [tokens](../../tokens/).

| Token file           | Kit name            | What it proves                                 |
| -------------------- | ------------------- | ---------------------------------------------- |
| `reference.json`     | Lumen Reference     | Baseline light OEM shell                       |
| `dark.json`          | Lumen Dark          | No hardcoded light surfaces or dark text       |
| `high-contrast.json` | Lumen High Contrast | Contrast, focus, shape tokens, non-color state |
| `oem-warm.json`      | Lumen OEM Warm      | Brand hue, typeface, and radius are data       |

## Adding a theme

1. Copy `tokens/reference.json` to `tokens/<id>.json`.
2. Change only values allowed by the [theming contract](../../specs/01-theming-contract.md).
3. Run `pnpm build` and `pnpm test:pack` from this package. Check contrast and capture screenshots under `screenshots/themes/<id>/`.

Do not fork component anatomy per OEM. If an OEM needs a new component, add it to the shared spec first, then to every kit.

## Density and spacing

Set density on the same element as the theme:

```html
<html data-lumen-theme="reference" data-lumen-density="comfortable">
```

`comfortable` uses the touch rhythm on every pointer. `compact` or omission follows the pointer: `--lumen-space-target` is 32px on fine pointers and always 44px on coarse pointers. The [content spacing](../../specs/03-layout.md#content-spacing) variables `--lumen-space-content-*` stay fixed.

## Motion

Use `--lumen-motion-fast` (100ms), `--lumen-motion-normal` (160ms) or `--lumen-motion-slow` (240ms) with `--lumen-motion-ease-standard`, `--lumen-motion-ease-enter` or `--lumen-motion-ease-exit`. With `prefers-reduced-motion: reduce`, all three durations resolve to `0ms`.
