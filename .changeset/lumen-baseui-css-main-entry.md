---
"@toutpt/lumen-baseui-css": patch
---

Add a `main` field pointing at `lib/index.js`. The package only declared `module` and `types`, so resolvers that follow Node entry-point semantics (including Vite's) failed to resolve the bare `@toutpt/lumen-baseui-css` specifier.
