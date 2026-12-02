Props of the `Checkbox` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/checkbox/Checkbox.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# label

- Type: `ReactNode` (required)
- Visible label text. Wrapped with the input in a <label> so clicking the text toggles the checkbox.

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
