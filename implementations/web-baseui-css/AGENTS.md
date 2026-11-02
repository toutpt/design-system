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
