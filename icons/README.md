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

TypeScript definitions are included: the package ships declaration files, so
`.svg`, `.svg?url`, and `.svg?react` imports typecheck out of the box with
`moduleResolution: "bundler"` or `"node16"`. No extra `declare module`
shims are needed in consumer projects.

### Vite + React

With [Vite](https://vite.dev/), import the raw SVG as a URL in three ways.
All of them are typed; plain and `?url` imports resolve to a `string` URL,
and `?react` resolves to a React function component.

```tsx
// Plain import: the bundler returns the asset URL as a string.
import addIconUrl from "@toutpt/lumen-icons/add.svg";

// Explicit URL import (identical result, explicit intent).
import addIconUrl from "@toutpt/lumen-icons/add.svg?url";

// React component import, requires vite-plugin-svgr.
import AddIcon from "@toutpt/lumen-icons/add.svg?react";
```

The `?react` form needs [`vite-plugin-svgr`](https://github.com/pd4d10/vite-plugin-svgr)
configured in `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

export default defineConfig({
  plugins: [react(), svgr()],
});
```

Then use the icon like any React component (typed as
`FC<SVGProps<SVGSVGElement>>`):

```tsx
<button aria-label="Add">
  <AddIcon width={20} height={20} />
</button>
```

Consumers of the `?react` form must have `react` (and its `@types/react`
types) installed, as the component types come from React.

Or inline the SVG markup directly; add `aria-hidden="true"` when adjacent text
already communicates the meaning, and give icon-only controls an accessible name.

## Rules

- Authoring, geometry, naming, and accessibility rules: [`specs/09-icon-assets.md`](../specs/09-icon-assets.md).
- Size, color, and style policy: [`specs/08-iconography.md`](../specs/08-iconography.md).
