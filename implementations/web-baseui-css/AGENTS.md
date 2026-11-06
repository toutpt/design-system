# Base UI CSS Modules

This package provides CSS module styles and typed TypeScript exports for Base UI components.

## Commands

- Build with `pnpm --filter @toutpt/lumen-baseui-css run build`.
- Check styles with `pnpm --filter @toutpt/lumen-baseui-css run stylelint`.
- Check formatting with `pnpm --filter @toutpt/lumen-baseui-css run format:check`.

## Conventions

- CSS classes use semantic kebab-case names rather than Base UI part names such as `root`.
- The TypeScript barrel exports each module as `<Component>Style`, for example `ButtonStyle`.
- Prefer native Base UI semantics and follow the component contracts in `../../specs/components/`.
- Spacing, radius, color, and typography values come from semantic theme tokens
  (`var(--lumen-space-*)`, `var(--lumen-color-*)`, …) only. Never duplicate
  pixel values in component CSS: tokens are pointer-adaptive
  (`@media (pointer: coarse)` in `../web-themes/themes.css` switches the
  spacing rhythm), so a component that hard-codes spacing would break the
  fine-pointer compact rhythm.
