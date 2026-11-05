# @toutpt/lumen-baseui-css

## 0.0.1

### Patch Changes

- a15370a: Ship the compiled `lib/` directory in the published tarball. `pnpm pack` excluded `lib/` because it is listed in the root `.gitignore`; the package now declares a `files` allowlist so the tarball contains the built JavaScript, types and CSS modules.
