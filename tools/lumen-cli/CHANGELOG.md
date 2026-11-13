# @toutpt/lumen-cli

## 0.1.0

### Minor Changes

- 2778cac: Add `@toutpt/lumen-cli`, the AI-native `lumen` command. Each `@toutpt/*` package can ship a `lumen.knowledge.json` manifest of entities (`type`, `slug`, `name`, `description`); the CLI discovers manifests across the workspace (or `node_modules/@toutpt/*`) and serves `lumen <type>` listings, when-to-use docs (`lumen <type> <slug> [name]`), and props tables (trailing `api` argument), with `--json` output and stable exit codes. Seeded with theme knowledge from `@toutpt/lumen-web-themes`.
- 2778cac: Phase 2 of the knowledge base: add `lumen doctor` to validate all discovered `lumen.knowledge.json` manifests (schema shape, package-name match, duplicate entities, missing docs). Ship generated knowledge for `@toutpt/lumen-baseui-css` (39 style maps, generated from the `src/index.ts` barrel via `generate:knowledge`), `@toutpt/lumen-css-modules` (18 utility entities), and a Banner entry for `@toutpt/lumen-react`. Each package now packs `lumen.knowledge.json` and its `lumen/` docs, and CI runs `lumen doctor`.
