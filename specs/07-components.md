# Components

YAML keys in DESIGN.md are the visual tokens. This file is the **behavior and anatomy** contract. Adding a component means updating every theme kit’s `components` map **and** this file.

Unknown DESIGN.md component properties (for example `borderColor`) may warn in the linter. Until the format grows, borders, icons, and motion are specified here.

## Shared rules

- Height of buttons, inputs, and list rows: `spacing.target` (44px) unless noted.
- Keyboard: each control is a single tab stop unless it contains inner tab stops (input with clear button).
- Hover is optional on touch-only; focus and pressed are required.
- Disabled: not in tab order; `disabled-*` colors; no hover.
- RTL: mirror padding and trailing icons.

State suffixes used in YAML: `hover`, `active`, `pressed`, `disabled`, `focus`, `selected`, `checked`.

## Button

**Keys:** `button-primary`, `button-secondary`, `button-tertiary` (+ states)

| Part | Spec |
| --- | --- |
| Label | `label-lg`, never empty; icon-only needs an accessible name |
| Leading icon | Optional, 20px, `on-primary` / `primary` as appropriate |
| Border | Primary: none. Secondary: 1px `outline-strong` (2px in high-contrast). Tertiary: none |
| Shape | `rounded.md` |
| Loading | Replace label with progress + keep accessible name; do not shrink height |

One primary per region. Destructive uses `error` / `on-error` (add `button-destructive` in a later revision; until then, do not recolor primary arbitrarily in apps).

**Keyboard:** Space and Enter activate.

## Text input

**Keys:** `input` (+ `focus`, `disabled`, `error`)

| Part | Spec |
| --- | --- |
| Label | Visible `label-lg` above or beside; not placeholder-only |
| Field | `body-md`, 1px `outline`, 2px `focus-ring` on focus |
| Helper / error | `caption`; error uses `on-error-container` on `error-container` or inline `error` text with icon |
| Required | Text “(required)” or equivalent, not color-only |

Multiline uses the same colors; min height 88px (2 × target).

## Checkbox and radio

**Keys:** `checkbox`, `radio` (+ `checked`, `disabled`)

- Glyph 20px; **hit target 44px**.
- Unchecked: `outline-strong` on `surface-container`.
- Checked: primary fill, on-primary check/dot.
- Label is `body-md`, clickable.
- Radios are grouped; arrow keys move selection within the group.

## Chip (filter / choice)

**Keys:** `chip`, `chip-selected`

- Height 32px visual, expand hit slop to 44px on touch.
- Selected: primary fill **and** `aria-pressed` / selected state.
- Trailing dismiss on input-chips (future) must be a separate 44px target.

## Card

**Keys:** `card`

- Padding `spacing.lg`.
- Whole-card press is a single control or contains inner controls, not both without a design (avoid nested buttons in a button).

## List item

**Keys:** `list-item`, `list-item-selected`

- Min height 44px.
- Leading/trailing slots 24px icons.
- Selected: tonal `surface` plus a start bar or check — not color-only in high-contrast (2px outline).

## Tooltip

**Keys:** `tooltip`

- Supplementary only. Timeout ~1.5s on hover; dismiss on Esc.
- Not for errors or required instructions.
- Contrast: inverse pair, AA.

## Focus appearance (all)

2px solid `focus-ring`, offset `spacing.focus-offset` (2px; 4px in high-contrast). Do not reuse hover fill as the only focus cue.

## Future atoms

Add next: switch, dialog, tabs, icon-button, link, banner, pagination. Each needs YAML + this anatomy + screenshots on all themes.

## Screenshots

`screenshots/components/{name}/{theme}-{state}.png`  
Examples: `button-primary/reference-rest.png`, `button-primary/oem-warm-focus.png`.
