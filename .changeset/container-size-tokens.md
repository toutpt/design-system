---
"@toutpt/lumen-web-themes": minor
---

feat(tokens): add a `container.*` token group with size tokens for page, modal, panel and card containers (`page-sm`/`page-lg`, `modal-sm`/`modal-md`/`modal-lg`, `panel-sm`/`panel-md`/`panel-lg`, `card-sm`/`card-md`/`card-lg`), identical across all themes. On web they generate `--lumen-container-<key>` CSS custom properties, and a "Containers" story showcases them in Storybook.
