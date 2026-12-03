Props of the `Select` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/select/Select.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# label

- Type: `string` (optional)
- Persistent visible label, programmatically associated via htmlFor. Optional: when omitted, pass `aria-label` so the control keeps an accessible name.

# aria-label

- Type: `string` (optional)
- Accessible name used when no visible `label` is rendered.

# options

- Type: `SelectOption[]` (optional)
- Options rendered as native <option> elements. Alternative to children.

# children

- Type: `ReactNode` (optional)
- Raw <option> elements. Alternative to options.

# id

- Type: `string` (optional)

# helperText

- Type: `ReactNode` (optional)
- Helper text associated through aria-describedby.

# errorText

- Type: `ReactNode` (optional)
- Error text associated through aria-describedby; sets aria-invalid.

# required

- Type: `boolean` (optional)
- Shows a "(required)" text cue next to the label.

# disabled

- Type: `boolean` (optional)

# placeholder

- Type: `string` (optional)
- Renders a disabled empty <option> shown when nothing is selected.

# value

- Type: `string` (optional)

# defaultValue

- Type: `string` (optional)

# onChange

- Type: `(value: string, event: ChangeEvent<HTMLSelectElement>) => void` (optional)

# name

- Type: `string` (optional)
