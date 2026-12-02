---
"@toutpt/lumen-react": minor
---

Add `type="multiple"` mode to `Accordion` so every section can be open at once: `value`/`defaultValue`/`onValueChange` now accept `string | string[] | null`, with `type="single"` (default) keeping the previous single-open behavior.
