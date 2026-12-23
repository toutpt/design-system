---
title: Spec - ButtonGroup
date: 2026-11-19
tags:
  - spec
  - plan
status: draft
---

# Spec: ButtonGroup

Source PRD: [2026-11-19-button-group.md](../prd/2026-11-19-button-group.md)

## Architecture impact

ButtonGroup and ButtonToolbar are new composite container components added to
`@toutpt/lumen-react`. They wrap existing `Button` components without
modifying Button itself. The key technical mechanism is a **negative outline
offset** on focused buttons inside a group: `outline-offset: -2px` draws the
focus ring inside the button's box so it is not clipped by flush adjacent
buttons — no padding is needed between grouped buttons. This introduces no
new theming tokens; the negative offset is the negated value of the existing
`spacing.focus-offset` token.

## Affected components

- `implementations/lumen-react/src/button-group/` — new component directory:
  - `ButtonGroup.tsx` — group container (`role="group"`, `aria-label`)
  - `ButtonToolbar.tsx` — toolbar container (`role="toolbar"`, `aria-label`)
  - `button-group.module.css` — styles: merged borders, corner rounding,
    negative focus offset for children
  - `button-group.module.css.d.ts` — typed CSS module
  - `index.ts` — exports
  - `spec.md` — colocated component spec
- `implementations/lumen-react/src/index.ts` — add `export * from "./button-group";`
- `specs/components/button-group.md` — platform-neutral component spec
- `specs/07-components.md` — add ButtonGroup/ButtonToolbar under "Actions"

## Task breakdown

| #   | Task                                                                                                                                                                                                                                                | Depends on | Maps to acceptance criterion                                          |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------------------------------------------------------------------- |
| 1   | Create `specs/components/button-group.md` platform-neutral spec defining YAML keys, anatomy, focus-inside mechanism, and evidence requirements                                                                                                      | —          | AC: roles, accessible names, focus visibility                         |
| 2   | Create `ButtonGroup.tsx` with `ButtonGroupProps` (`label: string`, `children`; `className?: never; style?: never;`), rendering a `role="group"` container with `aria-label`                                                                         | 1          | AC: role="group", aria-label                                          |
| 3   | Create `ButtonToolbar.tsx` with `ButtonToolbarProps` (`label: string`, `children`; `className?: never; style?: never;`), rendering a `role="toolbar"` container with `aria-label`                                                                   | 1          | AC: role="toolbar", aria-label                                        |
| 4   | Create `button-group.module.css`: no gap between child buttons, collapsed borders (negative margin or border-collapse trick), rounded outer corners only, and `outline-offset: calc(-1 * var(--lumen-space-focus-offset))` on focused child buttons | 2, 3       | AC: no gap, merged borders, corner rounding, focus ring inside button |
| 5   | Create `button-group.module.css.d.ts` and `index.ts`; export ButtonGroup, ButtonToolbar, and their props                                                                                                                                            | 2, 3, 4    | AC: exported from package                                             |
| 6   | Add `export * from "./button-group";` to `implementations/lumen-react/src/index.ts`                                                                                                                                                                 | 5          | AC: exported from package                                             |
| 7   | Create colocated `implementations/lumen-react/src/button-group/spec.md` mirroring the platform spec with React-specific notes                                                                                                                       | 1, 2       | AC: spec colocated per AGENTS.md                                      |
| 8   | Update `specs/07-components.md` to list ButtonGroup/ButtonToolbar under "Actions"                                                                                                                                                                   | 1          | AC: discoverability                                                   |
| 9   | Verify build (`pnpm build`) and capture evidence screenshots for all four theme kits showing default and keyboard-focus states                                                                                                                      | 2–8        | AC: visual evidence, focus visible, token-only                        |

## Riskiest assumption

The riskiest assumption is that a negative `outline-offset` (pulling the focus
ring inside the button) is sufficient to keep the focus indicator fully visible
and unclipped when buttons are flush against each other, across all four theme
kits and in high-contrast mode. If the focus ring is still partially obscured
by the adjacent button's border in some theme, the plan may need a 1px inner
box-shadow fallback or a z-index raise on the focused button. No POC needed —
the `outline-offset: -2px` pattern is well-established (Bootstrap uses exactly
this); the main risk is high-contrast forced-colors mode, which will be
verified in task 9.

## Out of scope

- Vertical (stacked) button groups.
- Contextual/colored button group variants.
- Split buttons (button + dropdown).
- className/style customization (prohibited by root AGENTS.md).
- Changes to the standalone Button component's focus behavior outside a group.
