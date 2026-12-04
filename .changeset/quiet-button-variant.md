---
"@toutpt/lumen-react": minor
"@toutpt/lumen-css-modules": minor
"@toutpt/lumen-web-themes": minor
---

feat(button): add "quiet" variant (no border, default body background and text color) and deprecate "tertiary", which is automatically rendered as "quiet" on both Button and IconButton. The `tertiary` / `on-tertiary` color tokens are removed from all themes and the theming contract, along with the `bg-tertiary`, `bg-on-tertiary`, `text-tertiary`, and `text-on-tertiary` utility classes.
