# @toutpt/lumen-react

## 0.1.1

### Patch Changes

- 8f799df: Ship the compiled `lib/` directory in the published tarball. The release script only built `@toutpt/lumen-baseui-css` before `changeset publish`, so `@toutpt/lumen-react@0.1.0` was packed without its build output and contained only `package.json`. The release script now builds every workspace package before publishing, and a `test:pack` check asserts the tarball contains the compiled entry points.

## 0.1.0

### Minor Changes

- de1d6d8: Create `@toutpt/lumen-react`, a React component package for the lumen design system, initialized with a `Banner` component implementing `specs/components/banner.md` (info/success/warning/error variants, status/alert live-region roles, optional named dismiss control).
