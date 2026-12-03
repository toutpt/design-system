Props of the `Radio` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/radio/Radio.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# label

- Type: `ReactNode` (optional)
- Visible label text. Wrapped with the input in a <label> so clicking the text selects the radio. Optional: when omitted, pass `aria-label` so the control keeps an accessible name.

# aria-label

- Type: `string` (optional)
- Accessible name used when no visible `label` is rendered.

# checked

- Type: `boolean` (optional)
- Controlled checked state. When omitted, the RadioGroup value/defaultValue decides.

# defaultChecked

- Type: `boolean` (optional)
- Uncontrolled initial checked state. When omitted, the RadioGroup defaultValue decides.

# onChange

- Type: `(checked: boolean, event: ChangeEvent<HTMLInputElement>) => void` (optional)
- Called with the new checked state and the change event.

# disabled

- Type: `boolean` (optional)
- Disabled state: cannot be selected, uses disabled tokens.

# required

- Type: `boolean` (optional)
- Native required attribute.

# id

- Type: `string` (optional)
- Id of the input. Generated with useId when omitted.

# name

- Type: `string` (optional)
- Native name attribute (the radio group). Defaults to the RadioGroup name.

# value

- Type: `string` (optional)
- Native value attribute; identifies this option within the group.

**RadioGroupProps**

Excluded (typed `never`): `className`, `style`.

# legend

- Type: `ReactNode` (optional)
- Descriptive group label rendered as the <legend> of the fieldset. Optional: when omitted, pass `aria-label` so the group keeps an accessible name.

# aria-label

- Type: `string` (optional)
- Accessible name for the group, applied to the <fieldset>, used when no visible `legend` is rendered.

# name

- Type: `string` (optional)
- Shared native name for all options in the group. Generated with useId when omitted so arrow keys move selection within the group.

# value

- Type: `string` (optional)
- Controlled group value: the option whose value matches is checked.

# defaultValue

- Type: `string` (optional)
- Uncontrolled initial group value.

# onChange

- Type: `(value: string, event: ChangeEvent<HTMLInputElement>) => void` (optional)
- Called with the selected value and the change event from the selected option.

# disabled

- Type: `boolean` (optional)
- Disables every option in the group.

# children

- Type: `ReactNode` (optional)
- Radio options of the group.
