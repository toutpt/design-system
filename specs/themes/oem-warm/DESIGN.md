---
version: alpha
name: Lumen OEM Warm
description: Sample OEM brand kit. Different hue, radius, and typeface to prove components are token-driven.
colors:
  primary: "#9B2C1F"
  on-primary: "#FFFFFF"
  primary-hover: "#822419"
  primary-pressed: "#6A1D14"
  secondary: "#5C5346"
  on-secondary: "#FFFFFF"
  tertiary: "#8A6D3B"
  on-tertiary: "#FFFFFF"
  surface: "#F7F3EC"
  surface-container: "#FFFCF7"
  on-surface: "#1C1712"
  on-surface-variant: "#5C5346"
  outline: "#D9D0C3"
  outline-strong: "#5C5346"
  error: "#B42318"
  on-error: "#FFFFFF"
  error-container: "#F9E4E1"
  on-error-container: "#7A271A"
  success: "#17663A"
  on-success: "#FFFFFF"
  warning: "#9A6700"
  on-warning: "#FFFFFF"
  focus-ring: "#9B2C1F"
  scrim: "#1C171299"
  disabled-surface: "#E8E1D5"
  disabled-on-surface: "#7A7164"
  inverse-surface: "#1C1712"
  inverse-on-surface: "#F7F3EC"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.015em
  headline-md:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
  title-md:
    fontFamily: "Source Sans 3, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
  body-lg:
    fontFamily: "Source Sans 3, 'Segoe UI', sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  body-md:
    fontFamily: "Source Sans 3, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "Source Sans 3, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  label-lg:
    fontFamily: "Source Sans 3, 'Segoe UI', sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
  label-md:
    fontFamily: "Source Sans 3, 'Segoe UI', sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.02em
  caption:
    fontFamily: "Source Sans 3, 'Segoe UI', sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
  code:
    fontFamily: "Source Code Pro, 'JetBrains Mono', monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
rounded:
  none: 0px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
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

# Lumen (OEM warm)

## Overview

Fictional OEM: warm paper, clay red actions, serif headlines, generous radius. Used to **fail** implementations that baked in Inter, 8px radius, or reference blue.

## Colors

- **Primary (#9B2C1F):** Clay red CTAs. If a button stays blue, the control is not themed.
- **Surface (#F7F3EC):** Warm limestone page. Cool gray leftover chrome is a defect.

## Typography

Headlines: **Source Serif 4**. UI: **Source Sans 3**. Metrics match reference sizes. If screens still render Inter, font tokens were ignored.

## Layout

Same spacing scale as the reference kit, including the pointer-adaptive rule (compact rhythm on fine pointers under unchanged `spacing.*` names). Larger radii must not overflow clipped parents — another common OEM failure.

## Elevation & Depth

Tonal warm layers. Avoid cool shadows (blue-gray). If a shadow is required, tint it from `on-surface`.

## Shapes

Buttons use 16px radius (`rounded.md`); cards 24px. Visibly softer than reference.

## Components

Identical keys. Primary fill must be clay, not reference blue.

## Do's and Don'ts

- Do use this kit in CI screenshot diffs against reference.
- Don't special-case “OEM” with extra padding or different anatomy.
- Do keep AA contrast; OEM taste is not a waiver.
- Don't load Inter as a fallback that hides missing OEM font files in tests.
