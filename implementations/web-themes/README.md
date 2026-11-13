# Web themes

Each theme ships as its own autonomous CSS file under `themes/`, with **light and dark mode** in the same file and the **font faces bundled** via `@fontsource/*` imports. Installing this package and importing one theme file is enough to get the tokens, both modes, and the fonts:

```css
@import "@toutpt/lumen-web-themes/themes/lumen.css";
/* or the full set: */
@import "@toutpt/lumen-web-themes/themes.css";
```

Apply a theme by setting `data-lumen-theme` on the document (or any subtree):

```html
<html data-lumen-theme="lumen">        <!-- follows the system color scheme -->
<html data-lumen-theme="lumen-light">  <!-- forced light -->
<html data-lumen-theme="lumen-dark">   <!-- forced dark -->
```

Every theme `<name>` supports all three forms: `data-lumen-theme="<name>"` (system preference via `prefers-color-scheme`), `"<name>-light"` and `"<name>-dark"` (forced).

| Export | Theme file | Fonts bundled |
| --- | --- | --- |
| `./themes.css` | all of the below | all |
| `./themes/lumen.css` | `themes/lumen.css` | Sora, Inter, JetBrains Mono |
| `./themes/high-contrast.css` | `themes/high-contrast.css` | Sora, Inter, JetBrains Mono |
| `./themes/oem-warm.css` | `themes/oem-warm.css` | Source Serif 4, Source Sans 3, Source Code Pro |

Each theme file is **autonomous**: importing it pulls in everything it needs (its dark mode via `prefers-color-scheme`, plus its `@font-face` fonts). The only shared file is `themes/_base.css` (elevation tokens) — the underscore prefix marks it as **private**: it is imported internally by every theme file but is not part of the public `exports` map, so don't import it directly.

Font packages (`@fontsource/*`) are regular `dependencies` of this package, so `pnpm install` / `npm install` fetches the `@font-face` files together with the theme.

## Validation themes

DESIGN.md has no `themes` token group. Each OEM or mode is a **complete kit** (front matter + sections) with the **same token names** as the root [`DESIGN.md`](../DESIGN.md).

| Directory | Kit name | What it proves |
| --- | --- | --- |
| (repo root) | Lumen Reference | Baseline light OEM shell |
| `dark/` | Lumen Dark | No hardcoded light surfaces or dark text |
| `high-contrast/` | Lumen High Contrast | Contrast, focus, shape tokens, non-color state |
| `oem-warm/` | Lumen OEM Warm | Brand hue, typeface, and radius are data |

## Adding a theme

1. Copy `DESIGN.md` from the repo root into `themes/<id>/DESIGN.md`.
2. Change `name`, `description`, and **values only**.
3. Keep every required token listed in [`specs/01-theming-contract.md`](../specs/01-theming-contract.md).
4. Keep component **keys** and `{token}` references identical.
5. Run `npm run lint` and add screenshots under `screenshots/themes/<id>/`.

Do not fork component anatomy per OEM. If an OEM needs a new component, add it to the shared spec first, then to every kit.

## Pointer-adaptive spacing

`themes.css` applies the Lumen spacing scale as two rhythms under the same
`--lumen-space-*` names:

1. **Default (fine pointer, mouse/trackpad):** compact 2-based rhythm
   (`xs` 2px … `3xl` 48px, `gutter`/`margin` 8px, `target` 32px).
2. **`@media (pointer: coarse)` (touch):** the original 4/8 rhythm —
   byte-identical to the values held in each DESIGN.md `spacing.*` table.

Components must keep consuming `var(--lumen-space-*)` only. They never
duplicate spacing pixel values and need no code change when the pointer mode
switches. See `specs/03-layout.md` and `specs/02-accessibility.md` for the
normative tables and the target-size exception.
