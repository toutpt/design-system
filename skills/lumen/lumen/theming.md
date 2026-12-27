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
`inverse-on-surface`, `surface-subtle`, `surface-raised`, `surface-hover`,
`surface-pressed`, `surface-selected`, `on-surface-muted`, `divider`,
`outline-control`, `primary-container`, `on-primary-container`, `info`, `on-info`.
Pairing rule: `on-*` is the foreground for its own fill; never use
`on-primary` on `surface`.

Required type roles: `display`, `headline-lg`, `headline-md`, `headline-sm`,
`title-md`, `body-lg`, `body-md`, `body-sm`, `label-lg`, `label-md`,
`input-lg`, `input-md`, `caption`, `code`, `body-prose` (16px/400/1.65),
`label-navigation` (14px/500/1.5), `code-inline` (14px/400/1.5).
`input-lg` / `input-md` are
field-text roles whose `fontSize` matches `label-lg` / `label-md`.
All four themes supply both roles. Use the family, weight and line height of `body-md` for `input-lg` and `body-sm` for `input-md`.
Quote family names containing standalone numbers, such as `'Source Sans 3'` and `'Source Serif 4'`, in CSS font stacks.
Use `code` for blocks and `code-inline` in prose. Both require a `monospace` fallback.

Required radius keys: `none`, `sm`, `md`, `lg`, `xl`, `full`.
Required spacing keys: `none`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`,
`gutter`, `margin`, `target`, `focus-offset`, `grid-columns`, `content-max`.
`grid-columns` is unitless `12`; `content-max` is `1200px`. Also required:
`content-field` (16px), `content-card` (24px), `content-workspace` (32px),
`content-section` (48px), `content-turn` (32px). These never change with density or pointer.

On the theme element, `data-lumen-density="comfortable"` uses touch spacing
and a 44px `target`. `compact` or omission follows the pointer (32px fine,
always 44px coarse).

Required `motion.*` keys: `fast` (100ms), `normal` (160ms), `slow` (240ms)
and `cubicBezier` curves `ease-standard`, `ease-enter`, `ease-exit`.
Use `--lumen-motion-<key>` on web. Reduced motion sets durations to `0ms`.

Required container keys (dimension tokens, identical in every theme — on web
they generate `--lumen-container-<key>` CSS variables): `page-sm` (840px),
`page-lg` (1200px), `modal-sm` (400px), `modal-md` (560px), `modal-lg`
(800px), `modal-xl` (1024px), `modal-xxl` (1280px), `panel-sm` (320px), `panel-md` (480px), `panel-lg` (640px),
`card-sm` (320px), `card-md` (480px), `card-lg` (720px). Use them as the
max-width/width of page, dialog, panel and card containers; never hardcode
container pixel widths.

Required border keys (composed DTCG `border` composites with `color`,
`width`, `style`): `outline`, `outline-strong`, `error`, `focus-ring`,
`none`, `control`, `divider`. Use `borders.control` (`outline-control`, at
least 3:1 against adjacent fills) for fields and `borders.divider` (`divider`)
for decorative separation. Widths reference `{outlineWidth.$value}` or `{focusRingWidth.$value}`.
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

Range sliders use colors.slider-accent (--lumen-color-slider-accent), which defaults to colors.primary in every kit.

## Required terminal colors

Use the monospace `code` role on `colors.terminal`. Use `on-terminal` for commands and output, `terminal-prompt` for user and host, `terminal-path` for directories, and `terminal-error` for labeled errors. Each needs 4.5:1 contrast against `terminal`. Use `terminal-cursor` for the caret (3:1 minimum). Pair `terminal-selection` with `on-terminal-selection` (4.5:1 minimum).
