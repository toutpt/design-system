# Storybook

Private Storybook host for the lumen design system. From the repository root:

```bash
pnpm install
pnpm build   # workspace packages resolve to their built lib/ output
pnpm storybook
```

or `pnpm storybook:build` to produce a static build in `storybook-static/`.

Stories live in [`src/stories/`](src/stories/) and cover the React components
(`React Components/*`), the app layout (`Layout/AppShell`), the data table,
the utility CSS modules, the icon set, and the styled-by-default native
elements (`React Components/*` defaults). Use the toolbar theme switcher to
preview the reference, dark, high-contrast, and OEM warm themes; the themes
come from [`@toutpt/lumen-web-themes`](../lumen-web-themes), generated from the
DTCG tokens in [`tokens/`](../../tokens/).
