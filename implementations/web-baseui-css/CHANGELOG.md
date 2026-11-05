# @toutpt/lumen-baseui-css

## 0.0.2

### Patch Changes

- eba6872: Add a `main` field pointing at `lib/index.js`. The package only declared `module` and `types`, so resolvers that follow Node entry-point semantics (including Vite's) failed to resolve the bare `@toutpt/lumen-baseui-css` specifier.

## 0.0.1

### Patch Changes

- a15370a: Ship the compiled `lib/` directory in the published tarball. `pnpm pack` excluded `lib/` because it is listed in the root `.gitignore`; the package now declares a `files` allowlist so the tarball contains the built JavaScript, types and CSS modules.
