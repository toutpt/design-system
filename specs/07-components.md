# Components

Component anatomy, states, keyboard behavior, and accessibility requirements
are maintained in one file per component under [`components/`](components/).
The `tokens/*.json` files define the visual tokens; component specs define behavior.
Adding or changing a component requires updating every theme token file and its
implementation evidence.

## Shared rules

- Buttons, inputs, list rows, and interactive hit areas use `spacing.target`
  (44px on touch, 32px on fine pointers — see `02-accessibility.md`) unless the
  component spec calls out a different visual size.
- Each control is one tab stop unless it contains a separate interactive
  control, such as a pagination item or an input clear button.
- Hover is optional on touch-only devices. Focus and pressed states are
  required.
- Disabled controls cannot activate and use the disabled semantic tokens.
- Mirror inline padding and directional icons for RTL; do not mirror
  nondirectional icons.
- Use semantic platform controls before recreating their behavior with ARIA.
- Component styles consume semantic tokens, not literal colors, sizes, or
  radii.

## Component specs

### Actions

- [Button](components/button.md)
- [Button group and toolbar](components/button-group.md)
- [Icon button](components/icon-button.md)
- [Link](components/link.md)

### Input and selection

- [Text input](components/text-input.md)
- [Select](components/select.md)
- [Checkbox](components/checkbox.md)
- [Radio](components/radio.md)
- [Range slider](components/range-slider.md)
- [Switch](components/switch.md)
- [Chip](components/chip.md)
- [Tabs](components/tabs.md)
- [Pagination](components/pagination.md)

### Data display

- [Table](components/table.md)

### Containers and feedback

- [Accordion](components/accordion.md)
- [Card](components/card.md)
- [Panel](components/panel.md)
- [List item](components/list-item.md)
- [Tooltip](components/tooltip.md)
- [Dialog](components/dialog.md)
- [Banner](components/banner.md)

## Focus appearance

Unless a component spec requires a stronger treatment, focus is a visible
`borders.focus-ring` outline (2px `focus-ring` width) offset by
`spacing.focus-offset` (2px; 4px in high-contrast). Focus must not rely on
hover fill or be clipped by a container.

**Buttons** pull the ring inside the control instead: a 5px auto
`focus-ring` outline with a negative offset
(`calc(-1 * spacing.focus-offset)`, −2px). The inside offset keeps the
button's size unchanged and guarantees the ring is not clipped when buttons
are grouped flush together (e.g. button groups).

## Evidence

For every shipped component, record its keyboard path, accessible name/role/
state, reference and dark contrast spot-checks, and high-contrast operability.
Store visual evidence under
`screenshots/components/{component}/{theme}-{state}.png` for reference, dark,
high-contrast, and oem-warm. Each component spec identifies representative
states to capture.
