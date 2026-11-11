---
'@toutpt/lumen-react': patch
---

Ship the compiled `lib/` directory in the published tarball. The release script only built `@toutpt/lumen-baseui-css` before `changeset publish`, so `@toutpt/lumen-react@0.1.0` was packed without its build output and contained only `package.json`. The release script now builds every workspace package before publishing, and a `test:pack` check asserts the tarball contains the compiled entry points.
