---
"@toutpt/lumen-react": major
---

Remove the public `./defaults` subpath export. The native-element wrappers under `src/defaults/` remain internal building blocks for the composite components (Button, IconButton, Dialog, Tooltip) but are no longer importable as `@toutpt/lumen-react/defaults`.
