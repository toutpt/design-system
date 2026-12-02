Props of the `Tabs` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/tabs/Tabs.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# value

- Type: `string` (optional)
- Controlled selected tab value.

# defaultValue

- Type: `string` (optional)
- Uncontrolled initial selected tab value. When omitted (and no controlled value is given), the first tab is selected automatically.

# onValueChange

- Type: `(value: string) => void` (optional)
- Called with the newly selected tab value on every change.

# children

- Type: `ReactNode` (required)
- TabList and TabPanel elements.

**TabListProps**

Excluded (typed `never`): `className`, `style`.

# label

- Type: `string` (required)
- Accessible name for the tablist landmark (aria-label).

# children

- Type: `ReactNode` (required)
- Tab elements.

**TabProps**

Excluded (typed `never`): `className`, `style`.

# value

- Type: `string` (required)
- Value identifying this tab; links it to the TabPanel with the same value.

# disabled

- Type: `boolean` (optional)
- Disabled tabs cannot be selected and are skipped by arrow-key navigation.

# children

- Type: `ReactNode` (required)
- Visible tab label; also the accessible name of the tab.

**TabPanelProps**

Excluded (typed `never`): `className`, `style`.

# value

- Type: `string` (required)
- Value of the Tab that controls this panel.

# children

- Type: `ReactNode` (required)
- Panel content. Only the panel whose value is selected is shown.
