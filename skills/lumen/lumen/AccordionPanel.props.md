Props of the `AccordionPanel` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/accordion-panel/AccordionPanel.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# title

- Type: `ReactNode` (required)
- Section title, rendered uppercase like an IDE side-panel view header.

# open

- Type: `boolean` (optional)
- Controlled open state. Leave undefined for uncontrolled usage.

# defaultOpen

- Type: `boolean` (optional)
- Initial open state when uncontrolled. Defaults to false.

# onOpenChange

- Type: `(open: boolean) => void` (optional)
- Called with the next open state on every toggle.

# badge

- Type: `ReactNode` (optional)
- Count badge aligned to the inline end of the header (e.g. pending changes).

# actions

- Type: `ReactNode` (optional)
- Header action slot (e.g. a "more actions" button). Clicks here do not toggle the panel.

# children

- Type: `ReactNode` (required)
- Panel content, typically TreeItem rows.
