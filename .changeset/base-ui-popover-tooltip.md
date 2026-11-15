---
"@toutpt/lumen-react": minor
---

Replace `@floating-ui/react` with `@base-ui/react` as the underlying implementation of the default `Popover` and `Tooltip` components. The public props are unchanged: `placement` still accepts values like `"top"` or `"bottom-start"`, and `Popover` keeps its controlled/uncontrolled `open` API. Hover/focus delays (200 ms open, 100 ms close) and Escape dismissal behave as before.
