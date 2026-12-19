Props of the `Chip` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/chip/Chip.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Chip items do not shrink in flex layouts; the containing row should wrap or scroll when space is limited.

Excluded (typed `never`): `className`, `style`.

# children

- Type: `ReactNode` (required)
- Visible label text. Also the accessible name of the toggle button.

# pressed

- Type: `boolean` (optional)
- Controlled pressed (selected) state.

# defaultPressed

- Type: `boolean` (optional)
- Uncontrolled initial pressed state. Ignored when `pressed` is set.

# onPressedChange

- Type: `( pressed: boolean, event: MouseEvent<HTMLButtonElement>, ) => void` (optional)
- Called with the new pressed state and the click event when the chip is toggled.

# disabled

- Type: `boolean` (optional)
- Disabled state: cannot be toggled, uses disabled tokens.

# id

- Type: `string` (optional)
- Native id attribute.

# name

- Type: `string` (optional)
- Native name attribute, for form submission.

# value

- Type: `string` (optional)
- Native value attribute, for form submission.
