# Lumen CSS Modules

This package provides core utility CSS modules and typed TypeScript exports
for building pages quickly with the Lumen design system.

## Commands

- Build with `pnpm --filter @toutpt/lumen-css-modules run build`.
- Check styles with `pnpm --filter @toutpt/lumen-css-modules run stylelint`.
- Check formatting with `pnpm --filter @toutpt/lumen-css-modules run format:check`.
- Check the published tarball with `pnpm --filter @toutpt/lumen-css-modules run test:pack`.

## Conventions

- Utility class names are generic kebab-case (`flex-row`, `p-md`, `text-primary`)
  with no framework prefix. Each utility area is its own `<name>.module.css`
  so consumers import only what they use.
- All values come from semantic theme tokens (`var(--lumen-*)` from
  `../web-themes/themes.css`) only. Never hardcode hex colors, font sizes,
  radii, or spacing in utility CSS: tokens are pointer-adaptive and themeable.
- The TypeScript barrel exports each module as `<Name>Style`, for example
  `FlexStyle`, mirroring `@toutpt/lumen-baseui-css`.
