# Theming contract (OEM)

A **theme** is a complete DESIGN.md kit whose YAML **keys** match this contract. Implementations bind UI to keys, never to the reference hex list.

The DESIGN.md format (`alpha`) has no built-in theme map. Multiple files are the supported pattern (same approach as other production kits).

## What an OEM may change

| Token group | OEM may change values? | Notes |
| --- | --- | --- |
| `colors.*` | Yes | All required keys must exist. Contrast rules still apply. |
| `typography.*.fontFamily` | Yes | Metrics (`fontSize`, `lineHeight`, `fontWeight`) should stay within ±1px / one weight step unless the OEM documents a density variant. |
| `typography.*` other fields | Discouraged | Size roles are a shared language across platforms. |
| `rounded.*` | Yes | High-contrast may flatten to `0px`. |
| `spacing.*` | No, except `margin` / `gutter` at large breakpoints | Rhythm stays 4/8 (touch) — on web, `spacing.*` **values may be pointer-adaptive**: a compact 2-based rhythm replaces the touch rhythm on fine pointers, under the same key names (see `03-layout.md`). Do not invent `spacing.13px`. |
| `components.*` keys | No | Same component ids and `{references}` everywhere. |
| Component hex literals | No | Only `{colors.*}` / `{rounded.*}` / `{spacing.*}` / `{typography.*}`. Transparent `backgroundColor` may use `#00000000`. |

## Required color keys

Every kit must define:

`primary`, `on-primary`, `primary-hover`, `primary-pressed`, `secondary`, `on-secondary`, `tertiary`, `on-tertiary`, `surface`, `surface-container`, `on-surface`, `on-surface-variant`, `outline`, `outline-strong`, `error`, `on-error`, `error-container`, `on-error-container`, `success`, `on-success`, `warning`, `on-warning`, `focus-ring`, `scrim`, `disabled-surface`, `disabled-on-surface`, `inverse-surface`, `inverse-on-surface`

Pairing rule: `on-*` is the foreground for that fill. Do not use `on-primary` on `surface`.

## Required type roles

`display`, `headline-lg`, `headline-md`, `headline-sm`, `title-md`, `body-lg`, `body-md`, `body-sm`, `label-lg`, `label-md`, `caption`, `code`

`code` is the monospace role for code blocks, inline code, and terminal output. Its `fontFamily` must end in a generic `monospace` fallback.

## Required radius and spacing keys

Radius: `none`, `sm`, `md`, `lg`, `xl`, `full`  
Spacing: `none`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `gutter`, `margin`, `target`, `focus-offset`, `grid-columns`, `content-max`

`grid-columns` is unitless `12`. `content-max` is a dimension (`1200px`). `target` is `44px` (coarse pointer); on web, `spacing.*` values may be pointer-adaptive under the same names (see `03-layout.md`).

## Runtime application

1. Load one kit into a **single token table** (CSS custom properties, WinUI resources, Android theme overlays). On web, kits shipped by `@toutpt/lumen-web-themes` are selected with `data-lumen-theme="<name>"` (follows `prefers-color-scheme`) or `data-lumen-theme="<name>-light"` / `"<name>-dark"` (forced mode).
2. Changing theme must not remount a different component tree for the same screen.
3. User or OEM default may follow OS light/dark; high-contrast must follow OS contrast / forced-colors when the platform exposes it.
4. Screenshot CI must render **reference, dark, high-contrast, oem-warm** for every shipped screen class (or a documented subset plus a waiver).

## Validation themes

| Kit | Failure mode it is designed to catch |
| --- | --- |
| Reference | Baseline |
| Dark | Light hardcoded fills/text, shadows as black smudges |
| High contrast | Missing borders, missing focus, radius hardcoded, color-only selected/error |
| OEM warm | Hardcoded blue, Inter, 8px radius |

If two kits look identical, the implementation is not themed.

## Adding OEM production kits

Place production OEM files under `themes/<oem-id>/` (or a private repo that still uses these key names). Do not fork `specs/07-components.md` per OEM.
