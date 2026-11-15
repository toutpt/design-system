---
"@toutpt/lumen-react": minor
---

Restructure the package: folder renamed from `implementations/web-react` to `implementations/lumen-react` (matching the package subname), root export now exposes only core components with styled native elements under the `./defaults` subpath export, per-component specs colocated at `src/<component>/spec.md`, and the `@toutpt/lumen-css-modules` dependency inlined away.
