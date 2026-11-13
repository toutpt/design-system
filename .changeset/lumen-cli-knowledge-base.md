---
"@toutpt/lumen-cli": minor
---

Add `@toutpt/lumen-cli`, the AI-native `lumen` command. Each `@toutpt/*` package can ship a `lumen.knowledge.json` manifest of entities (`type`, `slug`, `name`, `description`); the CLI discovers manifests across the workspace (or `node_modules/@toutpt/*`) and serves `lumen <type>` listings, when-to-use docs (`lumen <type> <slug> [name]`), and props tables (trailing `api` argument), with `--json` output and stable exit codes. Seeded with theme knowledge from `@toutpt/lumen-web-themes`.
