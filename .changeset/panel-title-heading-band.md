---
"@toutpt/lumen-react": patch
---

Fix Panel rendering no visible title when only `title` is passed: the heading band is now rendered when either `heading` or `title` is provided, so `title` alone produces the `<h3>` and the `aria-labelledby` on the `<section>` always points to an element that exists in the DOM.
