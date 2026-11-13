# @toutpt/lumen-cli

The `lumen` command is an AI-native interface over the Lumen design system
knowledge base. Each `@toutpt/*` package ships a `lumen.knowledge.json`
manifest; the CLI discovers those manifests (from the enclosing pnpm workspace,
or from `node_modules/@toutpt/*` when installed) and answers questions in
small, pipe-friendly chunks.

## Usage

```bash
lumen                                  # list knowledge types
lumen <type>                           # list entities: slug, name, description
lumen <type> <slug>                    # when-to-use doc for a slug ("." = package root)
lumen <type> <slug> <name>             # when-to-use doc for a named export
lumen <type> <slug> [name] api         # props table (trailing "api" argument)
```

Global options: `--json` for machine-readable output, `--root <dir>` to point
at a workspace root, `-h/--help`. Exit codes: `0` ok, `2` not found, `3` usage
error.

## Example

```bash
$ lumen component
component — 40 entities

@toutpt/lumen-baseui-css
  button   ButtonStyle   Lumen styles for the Base UI Button
  ...

$ lumen component button
# Button — @toutpt/lumen-baseui-css

Use Button for actions, never for links...

$ lumen component button ButtonStyle api
## ButtonStyle

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
...
```

## How packages contribute knowledge

Add `lumen.knowledge.json` at the package root (see
[knowledge.schema.json](knowledge.schema.json)):

```json
{
  "$schema": "@toutpt/lumen-cli/knowledge.schema.json",
  "package": "@toutpt/lumen-baseui-css",
  "entities": [
    {
      "type": "component",
      "slug": "button",
      "name": "ButtonStyle",
      "description": "Lumen styles for the Base UI Button"
    }
  ]
}
```

Entities are an index only — `type`, `slug` (import slug, empty = package
root), `name` (named import), and a one-line `description`. Deeper content
resolves by convention inside the package:

```
lumen/<type>/<slug>.md               when-to-use doc
lumen/<type>/<slug>/<name>.md        when-to-use doc for a named export
lumen/<type>/<slug>.api.json         props table ({"name", "props": [...]})
lumen/<type>/<slug>/<name>.api.json  props table for a named export
```

Never put normative token values in a manifest; token values are read from
`DESIGN.md` at query time.

## gh fallback

Every entity maps to files in this repository, so an agent can also fetch the
same content straight from GitHub:

```bash
gh api repos/toutpt/design-system/contents/implementations/web-baseui-css/lumen.knowledge.json
gh api repos/toutpt/design-system/contents/specs/components/button.md \
  -H 'Accept: application/vnd.github.raw'
```
