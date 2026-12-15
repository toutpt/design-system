Props of the `Switch` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/switch/Switch.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

The 20px thumb sits 3px inside the 44×26px track. It moves from inline start to inline end when checked, mirrors in RTL, and switches instantly with reduced motion. The label remains part of the hit target.

Excluded (typed `never`): `className`, `style`.

# label

- Type: `ReactNode` (optional)
- Visible persistent label text. Wrapped with the input in a <label> so clicking the text toggles the switch. Optional: when omitted, pass `aria-label` so the control keeps an accessible name.

# aria-label

- Type: `string` (optional)
- Accessible name used when no visible `label` is rendered.

# checked

- Type: `boolean` (optional)
- Controlled checked state.

# defaultChecked

- Type: `boolean` (optional)
- Uncontrolled initial checked state.

# onChange

- Type: `(checked: boolean, event: ChangeEvent<HTMLInputElement>) => void` (optional)
- Called with the new checked state and the change event.

# disabled

- Type: `boolean` (optional)
- Disabled state: cannot be toggled, uses disabled tokens.

# required

- Type: `boolean` (optional)
- Native required attribute.

# id

- Type: `string` (optional)
- Id of the input. Generated with useId when omitted.

# name

- Type: `string` (optional)
- Native name attribute.

# value

- Type: `string` (optional)
- Native value attribute.
