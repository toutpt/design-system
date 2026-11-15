# @toutpt/lumen-css-modules

Core utility CSS modules for the Lumen design system, distributed as a
JavaScript package so you can import individual CSS module files:

```js
// one import, compose utility names straight into className:
import { clx } from "@toutpt/lumen-css-modules";
<div className={clx("flex", "p-md", isActive && "bg-primary")} />;

// or grab the raw class map when you need it:
import { lumen } from "@toutpt/lumen-css-modules";
<div className={`${lumen.flex} ${lumen["p-md"]}`} />;

// or per-module typed maps / raw CSS module files:
import { DisplayStyle, FlexStyle } from "@toutpt/lumen-css-modules";
import flex from "@toutpt/lumen-css-modules/flex.module.css";
```

Utility classes are generic (no `md:` prefixes). Every value comes
from the semantic Lumen theme tokens (`--lumen-*`, defined in
`@toutpt/lumen-web-themes`), so utilities follow the active theme and the
pointer-adaptive spacing rhythm automatically. Apply a theme with
`<html data-lumen-theme="reference">` and import `@toutpt/lumen-web-themes/themes.css`.

## Modules

| Module               | Contents                                                            |
| -------------------- | ------------------------------------------------------------------- |
| `display`            | `block`, `flex`, `grid`, `hidden`, `sr-only`, …                     |
| `flex`               | direction, wrap, grow/shrink, items/justify/content/self, `gap-*`   |
| `grid`               | `grid-cols-1..12`, `col-span-*`, `grid-flow-*`                      |
| `layout`             | float, clear, isolation, object-fit, box-sizing, `container`        |
| `position`           | `relative`, `absolute`, `fixed`, `sticky`, `inset-*`                |
| `margin` / `padding` | `m-*`, `mx-*`, `p-*`, `px-*`, … on the `--lumen-space-*` scale      |
| `sizing`             | `w-*`, `h-*`, `min-w-target`, `min-h-target`, …                     |
| `text`               | alignment, decoration, transform, `truncate`, `text-*` colors       |
| `font`               | type scale: `display`, `headline-*`, `body-*`, `label-*`, `caption` |
| `background`         | `bg-*` semantic surface/brand/status colors                         |
| `border` / `radius`  | `border*`, `rounded-*` from `--lumen-radius-*`                      |
| `overflow`           | `overflow-*` and axis variants (with logical-property fallbacks)    |
| `patterns`           | `disclosure-*` hover/focus reveal, `focusable-*` stretched trigger  |
| `layer`              | `z-*` from the `--lumen-elevation-*` tokens                         |

## Commands

- Build with `pnpm --filter @toutpt/lumen-css-modules run build`.
- Check styles with `pnpm --filter @toutpt/lumen-css-modules run stylelint`.
- Check formatting with `pnpm --filter @toutpt/lumen-css-modules run format:check`.
