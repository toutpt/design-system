---
"@toutpt/lumen-icons": minor
---

feat(icons): add a `/react` subpath export shipping every icon as a typed React component (e.g. `AddIcon`, `ChevronDownIcon`). Components are generated from the SVG sources by `scripts/generate-react.mjs` and compiled to `lib/` with `tsc`; `react` (>= 18) is a peer dependency. They render the authored 24×24 `currentColor` markup, default to `aria-hidden="true"`, and reject `className`/`style` per the lumen customization rules.
