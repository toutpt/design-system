---
"@toutpt/lumen-web-themes": minor
"@toutpt/lumen-css-modules": patch
"@toutpt/lumen-react": patch
"@toutpt/lumen-table": patch
"@toutpt/lumen-layout": patch
---

Add composed `borders.*` tokens (DTCG `border` type: color + width + style) to
every theme token file and generate `--lumen-border-*` CSS variables from
them (`outline`, `outline-strong`, `error`, `focus-ring`, `none`). The
variables keep live `var(--*)` references to the color and width tokens, so
theme switching and high-contrast widths still cascade. Components and
utilities now use one `--lumen-border-*` variable instead of composing width,
style, and color at each call site. The flat `outlineWidth` / `focusRingWidth`
tokens remain and are what the composed tokens reference.
