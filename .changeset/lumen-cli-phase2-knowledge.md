---
"@toutpt/lumen-cli": minor
"@toutpt/lumen-baseui-css": patch
"@toutpt/lumen-css-modules": patch
"@toutpt/lumen-react": patch
---

Phase 2 of the knowledge base: add `lumen doctor` to validate all discovered `lumen.knowledge.json` manifests (schema shape, package-name match, duplicate entities, missing docs). Ship generated knowledge for `@toutpt/lumen-baseui-css` (39 style maps, generated from the `src/index.ts` barrel via `generate:knowledge`), `@toutpt/lumen-css-modules` (18 utility entities), and a Banner entry for `@toutpt/lumen-react`. Each package now packs `lumen.knowledge.json` and its `lumen/` docs, and CI runs `lumen doctor`.
