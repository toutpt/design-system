Props of the `Checkbox` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/checkbox/Checkbox.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

The check mark and mixed-state dash fit the same 20px square as the input. The enclosing label provides the larger `spacing.target` hit area.

Excluded (typed `never`): `className`, `style`.

# label

- Type: `ReactNode` (optional)
- Visible label text. Wrapped with the input in a <label> so clicking the text toggles the checkbox. Optional: when omitted, pass `aria-label` so the control keeps an accessible name.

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

# indeterminate

- Type: `boolean` (optional)
- Indeterminate (mixed) state: sets the native indeterminate property and shows a dash glyph.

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
