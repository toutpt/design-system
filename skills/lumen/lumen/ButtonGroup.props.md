Props of the `ButtonGroup` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/button-group/ButtonGroup.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# label

- Type: `string` (required)
- Accessible name for the group (rendered as `aria-label` on the `role="group"` container). Required: a group of related actions must be announced as one unit, e.g. "Text alignment" or "Pagination".

# children

- Type: `ReactNode` (required)
- Button elements. They render flush: no gap, merged borders, rounded outer corners only.
