---
version: alpha
name: Lumen Dark
description: Inverse-surface validation theme. Same token names as reference; catches hardcoded light fills and text.
colors:
  primary: "#8BB4FF"
  on-primary: "#0A1628"
  primary-hover: "#A4C4FF"
  primary-pressed: "#6D9AE8"
  secondary: "#C5CAD3"
  on-secondary: "#121417"
  tertiary: "#5EEAD4"
  on-tertiary: "#042F2E"
  surface: "#0E1116"
  surface-container: "#1C1F24"
  on-surface: "#F2F4F7"
  on-surface-variant: "#C5CAD3"
  outline: "#3D4654"
  outline-strong: "#C5CAD3"
  error: "#FFB4AB"
  on-error: "#3B0A0A"
  error-container: "#7A271A"
  on-error-container: "#FEE4E2"
  success: "#6CE9A6"
  on-success: "#052E1C"
  warning: "#FEC84B"
  on-warning: "#3B2500"
  focus-ring: "#8BB4FF"
  scrim: "#00000099"
  disabled-surface: "#2A2F36"
  disabled-on-surface: "#98A2B3"
  inverse-surface: "#F2F4F7"
  inverse-on-surface: "#121417"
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

# Lumen (dark)

## Overview

Validation kit: inverted surfaces with light type. Same personality and anatomy as reference. If a screen still looks like daylight, a fill or text color was hardcoded.

## Colors

- **Primary (#8BB4FF):** Light brand on dark surfaces; **on-primary** is near-black ink so filled buttons stay AA.
- **Surface (#0E1116)** and **surface-container (#1C1F24)** replace white/gray paper.
- Status tokens are light tints on dark containers. Do not reuse reference hex values.

## Typography

Identical roles and metrics to reference. Do not lighten font weight to “fix” dark mode; fix contrast with tokens.

## Layout

Same spacing, grid, and targets as the reference kit, including the pointer-adaptive rule: `spacing.*` names are unchanged and the compact rhythm applies on fine pointers.

## Elevation & Depth

Prefer lighter outlines (`outline-strong`) over drop shadows. Scrim is darker. Avoid large white cards on black — use `surface-container`.

## Shapes

Same radius scale as reference.

## Components

Same keys and states as reference. Secondary buttons sit on `surface-container` with primary-colored labels, not a leftover light-theme outline.

## Do's and Don'ts

- Do apply this kit as a full token table, not a CSS `filter: invert`.
- Don't keep `#FFFFFF` page backgrounds or `#121417` body text after the swap.
- Do re-check focus ring visibility on dark surfaces (3:1 against adjacent).
- Don't disable dark mode for “brand reasons” in an OEM product that ships this kit.
