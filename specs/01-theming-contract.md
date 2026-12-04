# Theming contract (OEM)

A **theme** is a `tokens/<name>.json` DTCG token file whose token paths match this contract (e.g. `tokens/reference.json`, `tokens/dark.json`). Implementations bind UI to token paths, never to the reference hex list.

DTCG JSON has no built-in theme map. One file per theme under `tokens/` is the supported pattern (same approach as other production kits). References use DTCG notation, e.g. `{colors.primary.$value}` (or plain path `colors.primary`).

## What an OEM may change

| Token group | OEM may change values? | Notes |
| --- | --- | --- |
| `colors.*` | Yes | All required keys must exist. Contrast rules still apply. |
| `typography.*.fontFamily` | Yes | Metrics (`fontSize`, `lineHeight`, `fontWeight`) should stay within ±1px / one weight step unless the OEM documents a density variant. |
| `typography.*` other fields | Discouraged | Size roles are a shared language across platforms. |
| `rounded.*` | Yes | High-contrast may flatten to `0px`. |
| `spacing.*` | No, except `margin` / `gutter` at large breakpoints | Rhythm stays 4/8 (touch) — on web, `spacing.*` **values may be pointer-adaptive**: a compact 2-based rhythm replaces the touch rhythm on fine pointers, under the same key names (see `03-layout.md`). Do not invent `spacing.13px`. |
| `container.*` | No | Container sizes are layout constants shared by every theme (see `03-layout.md`). |
| `borders.*` | Yes | Composed `border` tokens (color + width + style). Values should reference `{colors.*.$value}` / `{outlineWidth.$value}` / `{focusRingWidth.$value}` so one change re-themes every border. |
| `shadow.*` | Yes | Composed `shadow` tokens (`offsetX` + `offsetY` + `blur` + `spread` + `color`). High-contrast zeroes offsets/blur and uses a transparent color. See `06-elevation.md`. |
| `components.*` | N/A | Component anatomy is spec, not tokens — token files contain only `colors`, `typography`, `rounded`, `elevation`, `shadow`, `spacing`, `container`, `borders`, plus the top-level `outlineWidth` and `focusRingWidth` scalars. Component references use `{path.$value}` everywhere. |
| Component hex literals | No | Only `{colors.*.$value}` / `{rounded.*.$value}` / `{spacing.*.$value}` / `{typography.*.$value}` / `{borders.*.$value}` / `{shadow.*.$value}`. Transparent `backgroundColor` may use `#00000000`. |

## Required color keys

Every token file must define:

`primary`, `on-primary`, `primary-hover`, `primary-pressed`, `secondary`, `on-secondary`, `surface`, `surface-container`, `on-surface`, `on-surface-variant`, `outline`, `outline-strong`, `error`, `on-error`, `error-hover`, `error-pressed`, `error-container`, `on-error-container`, `success`, `on-success`, `warning`, `on-warning`, `focus-ring`, `scrim`, `disabled-surface`, `disabled-on-surface`, `inverse-surface`, `inverse-on-surface`

Pairing rule: `on-*` is the foreground for that fill. Do not use `on-primary` on `surface`.

## Required type roles

`display`, `headline-lg`, `headline-md`, `headline-sm`, `title-md`, `body-lg`, `body-md`, `body-sm`, `label-lg`, `label-md`, `input-lg`, `input-md`, `caption`, `code`

`input-lg` and `input-md` are field-text roles for form controls: their `fontSize` matches `label-lg` / `label-md` (so controls align with buttons at `spacing.target`), while `fontWeight` and `lineHeight` stay at body values.

`code` is the monospace role for code blocks, inline code, and terminal output. Its `fontFamily` must end in a generic `monospace` fallback.

## Required radius and spacing keys

Radius: `none`, `sm`, `md`, `lg`, `xl`, `full`  
Spacing: `none`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `gutter`, `margin`, `target`, `focus-offset`, `grid-columns`, `content-max`

`grid-columns` is unitless `12`. `content-max` is a dimension (`1200px`). `target` is `44px` (coarse pointer); on web, `spacing.*` values may be pointer-adaptive under the same names (see `03-layout.md`).

## Required container keys

Every token file must define the `container.*` group of dimension tokens (layout constants, identical in all themes): `page-sm` (840px), `page-lg` (1200px), `modal-sm` (400px), `modal-md` (560px), `modal-lg` (800px), `panel-sm` (320px), `panel-md` (480px), `panel-lg` (640px), `card-sm` (320px), `card-md` (480px), `card-lg` (720px). Use them as the `max-width`/`width` of page, dialog, panel and card containers. On web they generate `--lumen-container-<key>` CSS variables.

## Required border keys

Every token file must define composed `border` tokens under `borders.*`:

`outline`, `outline-strong`, `error`, `focus-ring`, `none`

Each is a DTCG composite (`$type: "border"`) with `color`, `width`, and `style`. `outline` / `outline-strong` / `error` use `{outlineWidth.$value}` as width; `focus-ring` uses `{focusRingWidth.$value}`. On web these generate `--lumen-border-<key>` CSS variables; use one token for a whole border instead of composing color, width, and style at the call site.

## Required shadow keys

Every token file must define composed `shadow` tokens under `shadow.*`:

`raised`, `overlay`, `modal`

Each is a DTCG composite (`$type: "shadow"`) with `offsetX`, `offsetY`, `blur`, `spread`, and `color`. The color is a hex8 literal: tinted from the theme's `on-surface` at low opacity in light themes (same pattern as `colors.scrim`), and pure black matching `colors.scrim` in the dark theme; `high-contrast` sets all offsets and blur to `0px` with a transparent color. On web these generate `--lumen-shadow-<key>` CSS variables (see `06-elevation.md`); use one token for a whole box-shadow instead of composing offsets at the call site.

## Runtime application

1. Load one token file (`tokens/<name>.json`) into a **single token table** (CSS custom properties, WinUI resources, Android theme overlays). On web, themes shipped by `@toutpt/lumen-web-themes` are selected with `data-lumen-theme="<name>"` (follows `prefers-color-scheme`) or `data-lumen-theme="<name>-light"` / `"<name>-dark"` (forced mode).
2. Changing theme must not remount a different component tree for the same screen.
3. User or OEM default may follow OS light/dark; high-contrast must follow OS contrast / forced-colors when the platform exposes it.
4. Screenshot CI must render **reference, dark, high-contrast, oem-warm** for every shipped screen class (or a documented subset plus a waiver).

## Validation themes

| Token file | Failure mode it is designed to catch |
| --- | --- |
| `tokens/reference.json` | Baseline |
| `tokens/dark.json` | Light hardcoded fills/text, shadows as black smudges |
| `tokens/high-contrast.json` | Missing borders, missing focus, radius hardcoded, color-only selected/error |
| `tokens/oem-warm.json` | Hardcoded blue, Inter, 8px radius |

If two themes look identical, the implementation is not themed.

## Adding OEM production themes

Place production OEM token files under `tokens/` (or a private repo that still uses these token paths). Do not fork `specs/07-components.md` per OEM.
