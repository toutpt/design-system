---
"@toutpt/lumen-web-themes": minor
---

Fix missing theme stylesheets: regenerate `themes.css`/`themes/*.css` from `tokens/*.json` (the entry point imported `themes/dark.css` and `themes/reference.css`, which were never generated, leaving every `--lumen-*` variable undefined), treat `tokens/reference.json` as the reference theme so it gets `dark.json` as its dark companion, and replace the stale `./themes/lumen.css` export with `./themes/reference.css` and `./themes/dark.css`. Storybook now builds the themes before starting.
