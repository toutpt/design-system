# Lumen Layout

React package exposing `AppShell`, a global full-page app layout for the Lumen
design system.

## Usage

```tsx
import { AppShell } from "@toutpt/lumen-layout";

<AppShell
  header={<strong>My app</strong>}
  sidePanel={<nav>…</nav>}
  propertyPanel={<aside>…</aside>}
  playgroundPanel={<div>…</div>}
  footer={<span>© …</span>}
  maxWidth="1400px"
>
  <main-page-content />
</AppShell>;
```

- The header bar, side panel, property panel, playground panel, and footer are
  all optional: each renders only when its content prop is provided.
- The playground panel docks under the main content, between the side and
  property panels.
- The layout is always centered and capped by `maxWidth` (a CSS length string,
  or a number of px). It defaults to the `content-max` theme token.
- Below the expanded breakpoint (840px, `specs/03-layout.md`) everything
  stacks in a single column.

## Commands

- Build with `pnpm --filter @toutpt/lumen-layout run build`.
- Check the published tarball with `pnpm --filter @toutpt/lumen-layout run test:pack`.

## Conventions

- Styling composes the utility classes of `@toutpt/lumen-css-modules`
  (`clx`, `bg-*`, `p-*`, …); the local `app-shell.module.css` only carries the
  grid areas, full-page height, panel widths, hairline separators, and the
  skip-link mechanics.
- All values come from semantic theme tokens (`var(--lumen-*)` from
  `@toutpt/lumen-web-themes/themes.css`) only. Never hardcode hex colors, font
  sizes, radii, or spacing in this package.
- Landmark semantics (`header`, `main`, `aside`, `section`, `footer`), a
  skip link, labeled regions, and visible focus are required; see
  `../../specs/02-accessibility.md`.
