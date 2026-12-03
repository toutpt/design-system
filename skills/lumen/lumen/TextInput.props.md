Props of the `TextInput` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/text-input/TextInput.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# label

- Type: `string` (optional)
- Persistent visible label, programmatically associated with the control. Optional: when omitted, pass `aria-label` so the control keeps an accessible name.

# aria-label

- Type: `string` (optional)
- Accessible name used when no visible `label` is rendered.

# id

- Type: `string` (optional)
- Control id. Defaults to a generated id via useId.

# helperText

- Type: `ReactNode` (optional)
- Helper text below the control, associated via aria-describedby.

# errorText

- Type: `ReactNode` (optional)
- Error text below the control. Presence of error text marks the field invalid.

# required

- Type: `boolean` (optional)
- Shows a "(required)" text cue next to the label.

# disabled

- Type: `boolean` (optional)
- Native disabled state; the control is removed from interaction.

# multiline

- Type: `boolean` (optional)
- Renders a <textarea> instead of an <input>.

# type

- Type: `string` (optional)
- Native input type. Ignored when multiline is true.

# placeholder

- Type: `string` (optional)
- Placeholder text. Never the only label.

# value

- Type: `string` (optional)

# defaultValue

- Type: `string` (optional)

# onChange

- Type: `( value: string, event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> ) => void` (optional)

# name

- Type: `string` (optional)

# autoComplete

- Type: `string` (optional)
