# Web implementation

A dependency-free HTML/CSS component gallery. Run `pnpm --filter @toutpt/web run dev`
to preview the components and switch between the reference, dark, high-contrast,
and OEM warm themes. “System default” follows the operating-system color scheme
and contrast preference.

The token tables in [`themes.css`](../web-themes/themes.css) provide the
CSS custom properties; component styles use those variables instead of
hard-coded theme values. [`index.html`](./index.html) uses native HTML controls,
and [`app.js`](./src/app.js) provides theme selection, chip state, dialog opening,
tab navigation, pagination, and tooltip dismissal. Component contracts are
indexed in [`specs/07-components.md`](../../specs/07-components.md), with
individual specs under [`specs/components/`](../../specs/components/).

See the [web platform contract](../../specs/platforms/web.md),
[accessibility requirements](../../specs/02-accessibility.md), and
[component contract](../../specs/07-components.md).
