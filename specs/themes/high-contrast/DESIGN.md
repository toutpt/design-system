---
version: alpha
name: Lumen High Contrast
description: Maximum-contrast validation theme. Catches weak type contrast, missing focus, and color-only state.
colors:
  primary: "#000000"
  on-primary: "#FFFFFF"
  primary-hover: "#1A1A1A"
  primary-pressed: "#000000"
  secondary: "#000000"
  on-secondary: "#FFFFFF"
  tertiary: "#000000"
  on-tertiary: "#FFFFFF"
  surface: "#FFFFFF"
  surface-container: "#FFFFFF"
  on-surface: "#000000"
  on-surface-variant: "#000000"
  outline: "#000000"
  outline-strong: "#000000"
  error: "#9F0000"
  on-error: "#FFFFFF"
  error-container: "#FFFFFF"
  on-error-container: "#9F0000"
  success: "#005430"
  on-success: "#FFFFFF"
  warning: "#7A3B00"
  on-warning: "#FFFFFF"
  focus-ring: "#000000"
  scrim: "#000000CC"
  disabled-surface: "#FFFFFF"
  disabled-on-surface: "#4A4A4A"
  inverse-surface: "#000000"
  inverse-on-surface: "#FFFFFF"
typography:
  display:
    fontFamily: "Sora, Inter, 'Segoe UI', sans-serif"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: "Sora, Inter, 'Segoe UI', sans-serif"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.015em
  headline-md:
    fontFamily: "Sora, Inter, 'Segoe UI', sans-serif"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: "Sora, Inter, 'Segoe UI', sans-serif"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.3
  title-md:
    fontFamily: "Inter, 'Segoe UI', sans-serif"
    fontSize: 16px
    fontWeight: 700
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
    fontWeight: 700
    lineHeight: 1.3
  label-md:
    fontFamily: "Inter, 'Segoe UI', sans-serif"
    fontSize: 12px
    fontWeight: 700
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
  sm: 0px
  md: 0px
  lg: 0px
  xl: 0px
  full: 0px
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
  focus-offset: 4px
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

# Lumen (high contrast)

## Overview

Stress-test kit for accessibility and OEM forced-colors. Near-black on near-white, zero radius, heavier type, thicker focus offset. If a control disappears, it was relying on subtle gray or a box-shadow instead of a real border.

## Colors

- **Primary and on-surface are black; surfaces are white.** Secondary and tertiary collapse to the same ink so brand hue cannot carry meaning.
- **Error (#9F0000)** remains a distinct status hue **and** must appear with text/icon.
- **Focus-ring** is black with a **4px** offset (`spacing.focus-offset`) so it stays visible on white and on inverse tooltips.

## Typography

Same sizes as reference; labels and headlines use weight 700 so thin type cannot hide low contrast.

## Layout

Unchanged grid. Spacing and targets are pointer-adaptive as in the reference kit (compact rhythm on fine pointers); `focus-offset` stays 4px in both pointer modes — layouts must not clip rings.

## Elevation & Depth

No shadows. Separation is a 2px (implementation) `outline` in black. Cards are white on white only if the outline is drawn.

## Shapes

All `rounded` tokens are `0px`, including `full`. Pills become rectangles. If a chip is still a circle, the implementation hardcoded `border-radius: 9999px`.

## Components

Same keys. Secondary buttons must draw a strong black outline (platform `borderColor` from `outline`). Selected list rows cannot depend on a 2% gray fill — use a 2px outline or prefix marker plus selected text.

## Do's and Don'ts

- Do treat this kit as the forced-colors / Windows High Contrast / Android high-contrast proxy.
- Don't rely on shadow, opacity 0.08 fills, or brand blue to show state.
- Do keep disabled distinguishable (border + “Disabled” is allowed; opacity-only is not).
- Don't clip focus rings in scroll views or overflow:hidden cards.
