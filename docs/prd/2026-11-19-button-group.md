---
title: PRD - ButtonGroup
date: 2026-11-19
tags:
  - prd
  - feature
status: draft
---

# PRD: ButtonGroup

## Intent

Design-system consumers need a way to visually group related buttons (e.g.
Left / Middle / Right, or pagination-style numbered groups) so that the
buttons read as a single segmented control rather than a row of independent
buttons. Bootstrap solves this with `.btn-group` and `.btn-toolbar`. The
critical focus-management detail: instead of adding padding between grouped
buttons (which would break the seamless segmented look), the focus ring is
pulled **inside** each button using `outline-offset: -2px`, so the focus
outline is visible without clipping against the adjacent button.

## Target Users

- Design-system consumers (developers building product UIs with `@toutpt/lumen-react`)
  who need segmented button groups (toolbars, pagination clusters, text-formatting
  controls, view switchers).
- End users who rely on keyboard navigation and need a clearly visible focus
  indicator on every button in a group, even when buttons are flush against
  each other.

## Scope

- In scope:
  - A `ButtonGroup` container component that wraps a series of `Button`s,
    rendering a `role="group"` element with a required `aria-label`.
  - Visual joining of buttons: no gap between adjacent buttons, shared/merged
    borders (double borders collapsed to 1px), and outer corners rounded
    while inner corners are square.
  - Focus management inside the group: the focus ring on each button uses a
    **negative outline offset** (`outline-offset: -2px`) so the ring is drawn
    inside the button's own box and is not clipped by neighboring buttons —
    no padding is added between grouped buttons.
  - A `ButtonToolbar` container component that combines multiple `ButtonGroup`s
    into a `role="toolbar"` element with a required `aria-label`, with spacing
    between groups.
  - Theming via semantic tokens only.
  - Accessibility: group/toolbar roles with accessible names, visible focus on
    every button, full keyboard operability.
- Out of scope:
  - Vertical button groups (stacked) — horizontal only in this iteration.
  - ButtonGroup variants with contextual colors (primary/error groups).
  - Split buttons (button + dropdown caret in one segment).
  - Custom className/style passthrough (components are non-customizable per
    root AGENTS.md).

## User Stories / Use Cases

- As a developer, I want to wrap related buttons in a ButtonGroup so that they
  render as a single segmented control with merged borders and no gaps.
- As a developer, I want each button in the group to show a clearly visible
  focus ring when navigated by keyboard, even though the buttons are flush
  against each other.
- As a developer, I want to combine multiple ButtonGroups into a ButtonToolbar
  (e.g. pagination + formatting groups) with proper spacing between groups.
- As an end user navigating by keyboard, I want to see exactly which button
  in a group has focus, without the focus ring being hidden behind an
  adjacent button.

## Functional & Non-Functional Requirements

- ButtonGroup must render a container with `role="group"` and a required
  `aria-label` (accessible name for the group).
- ButtonToolbar must render a container with `role="toolbar"` and a required
  `aria-label`.
- Adjacent buttons in a ButtonGroup must have no gap and collapsed (single)
  borders between them; only the first button's leading corners and the
  last button's trailing corners are rounded.
- Focus on any button inside a ButtonGroup must use `outline-offset: -2px`
  (negative) so the focus ring is drawn inside the button and remains fully
  visible without clipping — no padding is added between grouped buttons.
- All visual values must come from semantic tokens (no literal hex, sizes, radii).
- Non-functional: must meet `specs/02-accessibility.md` (visible focus, 3:1
  focus ring contrast, no color-only cues); must support RTL (border merging
  and corner rounding must mirror correctly).

## Acceptance Criteria

- [ ] Given a ButtonGroup with an `aria-label` wrapping multiple Buttons, when
      rendered, then the container has `role="group"` and the accessible name
      matches the label.
- [ ] Given a ButtonGroup with multiple Buttons, when rendered, then adjacent
      buttons have no gap and a single (non-double) border between them.
- [ ] Given a ButtonGroup, when rendered, then only the first button has
      rounded leading corners and only the last button has rounded trailing
      corners; inner buttons have square corners.
- [ ] Given any Button inside a ButtonGroup, when it receives keyboard focus,
      then its focus ring is fully visible inside the button's own box (negative
      outline offset) and is not clipped by adjacent buttons — no padding exists
      between grouped buttons.
- [ ] Given a ButtonToolbar with an `aria-label` wrapping multiple
      ButtonGroups, when rendered, then the container has `role="toolbar"` and
      groups are separated by spacing.
- [ ] Given a ButtonGroup or ButtonToolbar in any theme, when rendered, then
      all colors, borders, radii, and spacing resolve from semantic tokens.
- [ ] Given a ButtonGroup in RTL direction, when rendered, then border merging
      and corner rounding mirror correctly.

## Success Metrics

- ButtonGroup and ButtonToolbar are exported from `@toutpt/lumen-react`.
- Visual evidence captured for all four theme kits (reference, dark,
  high-contrast, oem-warm) showing default and focus states of a grouped
  button set.
- No consumer needs to pass className or style to achieve the segmented look.

## Constraints

- Components in `lumen-react` are non-customizable: no `className` or `style`
  props (enforced at the TypeScript level).
- All visual values must come from semantic tokens; no hex colors, font sizes,
  or radii in component code.
- Must follow `specs/02-accessibility.md` and `specs/07-components.md`.
- Must not modify the existing standalone Button component's focus behavior
  outside of a group context.

## Dependencies & Conflicts

- Depends on: [Button](../../specs/components/button.md) — ButtonGroup wraps
  existing Button components.
- Depends on: theming contract (`specs/01-theming-contract.md`) and
  accessibility spec (`specs/02-accessibility.md`).
- Source spec: [2026-11-19-button-group.md](../spec/2026-11-19-button-group.md)
- No conflicts with existing components identified.

## Open Questions

- Should ButtonGroup accept any interactive element as children, or only
  Button components? (Leaning toward Button-only for type safety, but open.)
- Should the negative outline offset be a new token (e.g. `focus-offset-inside`)
  or hardcoded as a derived value from `focus-offset`? (Leaning toward a
  derived negative of the existing `spacing.focus-offset` token.)
