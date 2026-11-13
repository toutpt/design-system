# @toutpt/lumen-react

## 0.1.2

### Patch Changes

- 2778cac: Phase 2 of the knowledge base: add `lumen doctor` to validate all discovered `lumen.knowledge.json` manifests (schema shape, package-name match, duplicate entities, missing docs). Ship generated knowledge for `@toutpt/lumen-baseui-css` (39 style maps, generated from the `src/index.ts` barrel via `generate:knowledge`), `@toutpt/lumen-css-modules` (18 utility entities), and a Banner entry for `@toutpt/lumen-react`. Each package now packs `lumen.knowledge.json` and its `lumen/` docs, and CI runs `lumen doctor`.

## 0.1.1

### Patch Changes

- 8f799df: Ship the compiled `lib/` directory in the published tarball. The release script only built `@toutpt/lumen-baseui-css` before `changeset publish`, so `@toutpt/lumen-react@0.1.0` was packed without its build output and contained only `package.json`. The release script now builds every workspace package before publishing, and a `test:pack` check asserts the tarball contains the compiled entry points.

## 0.1.0

### Minor Changes

- de1d6d8: Create `@toutpt/lumen-react`, a React component package for the lumen design system, initialized with a `Banner` component implementing `specs/components/banner.md` (info/success/warning/error variants, status/alert live-region roles, optional named dismiss control).
