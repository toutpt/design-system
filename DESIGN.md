---
version: alpha
name: Lumen Reference
description: OEM-neutral light reference theme. Semantic tokens only; swap this kit without changing component anatomy.
colors:
  primary: "#0B4FBF"
  on-primary: "#FFFFFF"
  primary-hover: "#0943A3"
  primary-pressed: "#073686"
  secondary: "#3D4654"
  on-secondary: "#FFFFFF"
  tertiary: "#0F766E"
  on-tertiary: "#FFFFFF"
  surface: "#F5F7FA"
  surface-container: "#FFFFFF"
  on-surface: "#121417"
  on-surface-variant: "#3D4654"
  outline: "#C5CAD3"
  outline-strong: "#3D4654"
  error: "#B42318"
  on-error: "#FFFFFF"
  error-container: "#FEE4E2"
  on-error-container: "#7A271A"
  success: "#067647"
  on-success: "#FFFFFF"
  warning: "#B54708"
  on-warning: "#FFFFFF"
  focus-ring: "#0B4FBF"
  scrim: "#12141799"
  disabled-surface: "#E4E7EC"
  disabled-on-surface: "#667085"
  inverse-surface: "#121417"
  inverse-on-surface: "#F5F7FA"
typography:
  display:
    fontFamily: "Sora, Inter, 'Segoe UI', sans-serif"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: "Sora, Inter, 'Segoe UI', sans-serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.015em
  headline-md:
    fontFamily: "Sora, Inter, 'Segoe UI', sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: "Sora, Inter, 'Segoe UI', sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
  title-md:
    fontFamily: "Inter, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
  body-lg:
    fontFamily: "Inter, 'Segoe UI', sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  body-md:
    fontFamily: "Inter, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "Inter, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  label-lg:
    fontFamily: "Inter, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
  label-md:
    fontFamily: "Inter, 'Segoe UI', sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.02em
  caption:
    fontFamily: "Inter, 'Segoe UI', sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
  code:
    fontFamily: "JetBrains Mono, 'SF Mono', Menlo, monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
elevation:
  base: 0
  backdrop: 99
  modal: 100
  overlay: 200
  highest: 300
  maximum: 9999
spacing:
  none: 0px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  gutter: 16px
  margin: 16px
  target: 44px
  focus-offset: 2px
  grid-columns: 12
  content-max: 1200px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
    height: "{spacing.target}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-primary-active:
    backgroundColor: "{colors.primary-pressed}"
  button-primary-pressed:
    backgroundColor: "{colors.primary-pressed}"
  button-primary-focus:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-primary-disabled:
    backgroundColor: "{colors.disabled-surface}"
    textColor: "{colors.disabled-on-surface}"
  button-secondary:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
    height: "{spacing.target}"
  button-secondary-hover:
    backgroundColor: "{colors.surface}"
  button-secondary-disabled:
    backgroundColor: "{colors.disabled-surface}"
    textColor: "{colors.disabled-on-surface}"
  button-tertiary:
    backgroundColor: "#00000000"
    textColor: "{colors.primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
    height: "{spacing.target}"
  button-tertiary-hover:
    backgroundColor: "{colors.surface}"
  button-tertiary-disabled:
    textColor: "{colors.disabled-on-surface}"
  input:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
    height: "{spacing.target}"
  input-focus:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
  input-disabled:
    backgroundColor: "{colors.disabled-surface}"
    textColor: "{colors.disabled-on-surface}"
  input-error:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
  checkbox:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    size: 20px
  checkbox-checked:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  checkbox-disabled:
    backgroundColor: "{colors.disabled-surface}"
    textColor: "{colors.disabled-on-surface}"
  radio:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
    size: 20px
  radio-checked:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "{spacing.sm}"
    height: 32px
  chip-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  chip-hover:
    backgroundColor: "{colors.surface}"
  chip-focus:
    backgroundColor: "{colors.surface}"
  chip-disabled:
    backgroundColor: "{colors.disabled-surface}"
    textColor: "{colors.disabled-on-surface}"
  card:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  list-item:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    padding: "{spacing.md}"
    height: "{spacing.target}"
  list-item-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
  list-item-hover:
    backgroundColor: "{colors.surface}"
  list-item-focus:
    backgroundColor: "{colors.surface}"
  list-item-disabled:
    backgroundColor: "{colors.disabled-surface}"
    textColor: "{colors.disabled-on-surface}"
  tooltip:
    backgroundColor: "{colors.inverse-surface}"
    textColor: "{colors.inverse-on-surface}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  switch:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
    size: 20px
    height: "{spacing.target}"
  switch-checked:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  switch-hover:
    backgroundColor: "{colors.surface}"
  switch-disabled:
    backgroundColor: "{colors.disabled-surface}"
    textColor: "{colors.disabled-on-surface}"
  dialog:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  tabs:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.label-lg}"
    padding: "{spacing.sm}"
    height: "{spacing.target}"
  tabs-selected:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.primary}"
  tabs-hover:
    backgroundColor: "{colors.surface}"
  tabs-focus:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.primary}"
  tabs-disabled:
    backgroundColor: "{colors.disabled-surface}"
    textColor: "{colors.disabled-on-surface}"
  icon-button:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    size: "{spacing.target}"
  icon-button-hover:
    backgroundColor: "{colors.surface}"
  icon-button-pressed:
    backgroundColor: "{colors.surface}"
  icon-button-disabled:
    backgroundColor: "{colors.disabled-surface}"
    textColor: "{colors.disabled-on-surface}"
  link:
    backgroundColor: "#00000000"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
  link-hover:
    backgroundColor: "{colors.surface}"
  link-visited:
    textColor: "{colors.secondary}"
  link-disabled:
    textColor: "{colors.disabled-on-surface}"
  banner:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  banner-info:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
  banner-success:
    backgroundColor: "{colors.success}"
    textColor: "{colors.on-success}"
  banner-warning:
    backgroundColor: "{colors.warning}"
    textColor: "{colors.on-warning}"
  banner-error:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
  pagination:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: "{spacing.xs}"
    size: "{spacing.target}"
  pagination-current:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  pagination-hover:
    backgroundColor: "{colors.surface}"
  pagination-disabled:
    backgroundColor: "{colors.disabled-surface}"
    textColor: "{colors.disabled-on-surface}"
  select:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
    height: "{spacing.target}"
  select-hover:
    backgroundColor: "{colors.surface}"
  select-focus:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
  select-disabled:
    backgroundColor: "{colors.disabled-surface}"
    textColor: "{colors.disabled-on-surface}"
  select-error:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
  table:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  table-header:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
  table-row-hover:
    backgroundColor: "{colors.surface-container}"
  table-row-selected:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.primary}"
  table-row-disabled:
    backgroundColor: "{colors.disabled-surface}"
    textColor: "{colors.disabled-on-surface}"
---

# Lumen (reference)

## Overview

Lumen is an OEM-neutral shell: calm, dense enough for productivity, open enough for consumer apps. Personality comes from the **theme kit**, not from one-off component styling. The reference look is a light, precise control surface — industrial product UI without luxury chrome.

Implementations must feel native on each platform (web, Windows, Android) while sharing token names, spacing rhythm, type roles, and component anatomy. Brand expression is limited to theme values: color, optional typeface substitution, and radius scale.

Default density is comfortable, not sparse. Interactive chrome uses a 44px minimum target on touch (pointer-adaptive — see Layout). Motion is short and functional; respect reduced-motion.

## Colors

Semantic roles only. Hex values below are the **reference theme**, not brand law.

- **Primary (#0B4FBF):** Trust blue for the single most important action and selected controls. Pair with **on-primary (#FFFFFF)**.
- **Secondary (#3D4654):** Neutral ink for secondary fills and strong outlines, not a second brand hue.
- **Tertiary (#0F766E):** Teal reserved for non-brand highlights (progress, success-adjacent illustration). Do not use as a second primary button.
- **Surface (#F5F7FA) / surface-container (#FFFFFF):** Page vs contained content. Body text is **on-surface (#121417)**; metadata is **on-surface-variant (#3D4654)**.
- **Outline (#C5CAD3):** Default borders. **outline-strong** for high-emphasis hairlines.
- **Error / success / warning:** Status only. Never as decoration. Error text and icons must also have a non-color cue (icon + text).
- **Focus-ring (#0B4FBF):** Keyboard focus. Must remain visible on every background; high-contrast themes may thicken the ring rather than recolor it away from 3:1 against adjacent color.
- **Disabled-***: Disabled is a state, not a color experiment. Contrast may fall below 4.5:1 by design.

Do not add `blue-500`-style primitives to components. If an OEM needs a palette, map it into these roles in a new theme file.

## Typography

One family in the reference kit: **Inter**. OEMs may substitute a licensed equivalent of the same metrics (see theming contract). Roles, not tags, are normative.

- **Display / headlines:** Semi-bold, slightly tight tracking. One display per view maximum.
- **Title-md:** Section titles inside cards and dialogs.
- **Body-lg / body-md:** Readable copy. Body-md is the default UI size (16px). Do not drop body text below 14px (`body-sm`) except helper and dense tables.
- **Labels:** Semi-bold; used on buttons, tabs, and field labels. Not uppercase by default.
- **Caption:** Timestamps, legal, charts. Not for primary instructions.

Line length for reading: aim 45-75 characters. Never lock web text zoom.

## Layout

Spacing is pointer-adaptive on web. The `spacing.*` table above holds the coarse-pointer (touch) values: a 4/8 grid (0, 4, 8, 16, 24, 32, 48, 64). On fine pointers (mouse/trackpad) — the default in `implementations/web-themes/themes.css` — a compact 2-based rhythm applies under the **same token names**: `xs` 2px, `sm` 4px, `md` 8px, `lg` 16px, `xl` 24px, `2xl` 32px, `3xl` 48px, `gutter`/`margin` 8px, `target` 32px (`grid-columns`, `content-max`, `focus-offset` unchanged). This is the documented exception to the single-rhythm rule: components consume `spacing.*` tokens only, so the pointer switch needs no component code change. Native platforms keep the touch rhythm until their input-modality API is adopted.

- **Grid:** 12 columns at `content-max` 1200px for large canvases; collapse to 4 then 8 columns by breakpoint (see `specs/03-layout.md`). Native apps use the same spacing tokens, not CSS breakpoints copied blindly.
- **Containment:** Related actions live in `card` surfaces. Do not nest cards more than one level.
- **Safe areas:** Honor system insets (notch, taskbar, gesture bar). Content must not sit under persistent chrome.
- **Targets:** `spacing.target` — 44px on touch, 32px on fine pointers (above the 24px WCAG 2.5.8 minimum) — is the minimum interactive size, including icon-only controls (hit area may exceed the glyph). Adjacent targets smaller than 44px keep at least 8px (`md` on the fine rhythm) between them.

## Elevation & Depth

Hierarchy is mostly **tonal**: surface vs surface-container, plus 1px `outline`. Shadows are optional and must use theme tokens if introduced in an implementation (DESIGN.md has no shadow group yet).

- Resting cards: border, no drop shadow.
- Dialogs / popovers: scrim `{colors.scrim}` plus a single moderate shadow or a stronger outline on `high-contrast`.
- Do not stack competing elevation tricks (heavy shadow + strong fill + thick border).

## Shapes

Reference radius is modest: controls `rounded.md` (8px), cards `rounded.lg` (12px), pills `rounded.full`. Checkboxes are `sm`; radios are circular.

OEMs may retune the `rounded` scale (see `oem-warm`). Do not mix sharp and fully rounded buttons in one view unless the component spec says so (chips vs buttons).

## Components

Atoms below match YAML keys. Behavior, keyboard, and ARIA live in the
individual specs under `specs/components/`, indexed by `specs/07-components.md`.
Variants inherit unspecified properties from the base key. Sizes quoting 44px or
`spacing.target` are touch values; on fine pointers the compact rhythm applies
(Layout).

- **Buttons:** Primary = filled brand. Secondary = outlined container (implementations draw `outline` even if the token schema has no `borderColor`). Tertiary = text/ghost. One primary per region. Height `spacing.target` (44px on touch / 32px on fine pointers).
- **Input:** Container fill, 8px padding, 44px height. Focus uses `focus-ring` (2px offset). Error uses `error` border plus helper text in `on-error-container` on `error-container` — not color-only.
- **Checkbox / radio:** 20px glyph, 44px hit target. Checked uses primary fill and on-primary mark.
- **Chip:** Filter/choice. Selected inverts to primary.
- **Card:** Surface-container, 24px padding, lg radius.
- **List item:** Minimum 44px row. Selected is tonal, not a loud fill.
- **Tooltip:** Inverse surface; never the only way to get essential information.
- **Switch:** Native switch semantics; show both track and thumb state.
- **Dialog:** Modal surface with a scrim, managed focus, and an explicit dismiss path.
- **Tabs:** Peer panels with selected state and keyboard navigation.
- **Icon button:** 44px target with a programmatic accessible name.
- **Link:** Navigation semantics, with a non-color distinction.
- **Banner:** Status text and icon; never communicate status by color alone.
- **Pagination:** Named navigation, current-page state, and 44px targets.

Disabled controls do not receive pointer or keyboard activation. Focus must still be programmatically possible only when the control remains in tab order (usually it should not).

## Do's and Don'ts

- Do map every color through semantic tokens so OEM themes swap cleanly.
- Don't hard-code hex, rgba literals, or platform default blues in components.
- Do keep text/icon contrast at WCAG 2.2 AA on reference and dark themes (4.5:1 normal text, 3:1 large text and UI chrome).
- Don't use color as the only error or selected cue.
- Do show a visible focus ring on keyboard focus (`focus-ring`, 2px, offset 2px).
- Don't remove focus outlines or set `outline: none` without a replacement that meets 3:1.
- Do test UI against `themes/dark`, `themes/high-contrast`, and `themes/oem-warm`.
- Don't ship a layout that clips or overflows only on one theme (usually a hardcoded width or color-on-color).
- Do use `body-md` or larger for readable instructions.
- Don't place essential copy in tooltips or hover-only surfaces on touch platforms.
