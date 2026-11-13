# @toutpt/lumen-icons

The shared monoline SVG icon set of the lumen design system. One standalone
file per icon, named by semantic kebab-case (`icons/add.svg`, `icons/user.svg`).

Every icon is authored on a `24 × 24` canvas with a `2`-unit `currentColor`
stroke, so icons stay monochromatic and follow the active theme's text color.
Consumers scale the same source to the standard sizes (16, 20, 24, 32, 48 px).

## Usage

```bash
pnpm add @toutpt/lumen-icons
```

```ts
import addIconUrl from "@toutpt/lumen-icons/add.svg";
```

Or inline the SVG markup directly; add `aria-hidden="true"` when adjacent text
already communicates the meaning, and give icon-only controls an accessible name.

## Rules

- Authoring, geometry, naming, and accessibility rules: [`specs/09-icon-assets.md`](../specs/09-icon-assets.md).
- Size, color, and style policy: [`specs/08-iconography.md`](../specs/08-iconography.md).
