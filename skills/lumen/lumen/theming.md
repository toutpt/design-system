Theming contract (OEM). Self-contained summary; maintain with an LLM from
the theming contract spec in `specs/01-theming-contract.md` and the token
files in `tokens/`.

A theme is a DTCG token file under `tokens/` (one file per theme:
`reference.json`, `dark.json`, `high-contrast.json`, `oem-warm.json`).
Implementations bind UI to token paths, never to reference hex values.
Token references use DTCG notation such as `{colors.primary.$value}`.

Components consume semantic tokens only: `primary`, `on-primary`,
`surface`, `on-surface`, `error`, and so on. Never put hex colors, font
sizes, or radii in component code. The only allowed hex literal is
transparent `#00000000` for backgrounds.

Required color keys in every token file: `primary`, `on-primary`,
`primary-hover`, `primary-pressed`, `secondary`, `on-secondary`,
`surface`, `surface-container`, `on-surface`,
`on-surface-variant`, `outline`, `outline-strong`, `error`, `on-error`,
`error-hover`, `error-pressed`, `error-container`, `on-error-container`,
`success`, `on-success`, `warning`, `on-warning`, `focus-ring`, `scrim`,
`disabled-surface`, `disabled-on-surface`, `inverse-surface`,
`inverse-on-surface`.
Pairing rule: `on-*` is the foreground for its own fill; never use
`on-primary` on `surface`.

Required type roles: `display`, `headline-lg`, `headline-md`, `headline-sm`,
`title-md`, `body-lg`, `body-md`, `body-sm`, `label-lg`, `label-md`,
`input-lg`, `input-md`, `caption`, `code`. `input-lg` / `input-md` are
field-text roles whose `fontSize` matches `label-lg` / `label-md`.
`code` is monospace and its `fontFamily` must end in a generic `monospace`
fallback.

Required radius keys: `none`, `sm`, `md`, `lg`, `xl`, `full`.
Required spacing keys: `none`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`,
`gutter`, `margin`, `target`, `focus-offset`, `grid-columns`, `content-max`.
`target` is `44px` on coarse pointers and may be `32px` on fine pointers
(web); `grid-columns` is unitless `12`; `content-max` is `1200px`. Do not
invent new spacing values.

Required container keys (dimension tokens, identical in every theme — on web
they generate `--lumen-container-<key>` CSS variables): `page-sm` (840px),
`page-lg` (1200px), `modal-sm` (400px), `modal-md` (560px), `modal-lg`
(800px), `panel-sm` (320px), `panel-md` (480px), `panel-lg` (640px),
`card-sm` (320px), `card-md` (480px), `card-lg` (720px). Use them as the
max-width/width of page, dialog, panel and card containers; never hardcode
container pixel widths.

Required border keys (composed DTCG `border` composites with `color`,
`width`, `style`): `outline`, `outline-strong`, `error`, `focus-ring`,
`none`. Widths reference `{outlineWidth.$value}` or `{focusRingWidth.$value}`.
On web they generate `--lumen-border-<key>` CSS variables; use one token
for a whole border instead of composing color, width, and style at the
call site.

What an OEM may change: all `colors.*` values (all required keys must
exist and contrast rules still apply), `typography.*.fontFamily`,
`rounded.*`, `borders.*`, and large-breakpoint `spacing.margin` /
`spacing.gutter`. Type metrics (`fontSize`, `lineHeight`, `fontWeight`)
should stay within ±1px or one weight step. Spacing rhythm (4/8 on touch)
and `container.*` sizes are not changeable. Component anatomy is spec, not
tokens.

Runtime application: load one token file as a single token table (CSS
custom properties on web, platform resource dictionaries elsewhere). On
web, themes shipped by `@toutpt/lumen-web-themes` are selected with
`data-lumen-theme="<name>"` (follows `prefers-color-scheme`) or forced
with `data-lumen-theme="<name>-light"` / `"<name>-dark"`. Changing theme
must not remount the component tree. High-contrast must follow OS
contrast / forced-colors.

Validation themes and what they catch: `reference` is the baseline,
`dark` catches hardcoded light fills and black-shadow smudges,
`high-contrast` catches missing borders, missing focus, hardcoded radius,
color-only state, and `oem-warm` catches hardcoded blue, Inter, 8px radius.
If two themes look identical, the implementation is not themed.
