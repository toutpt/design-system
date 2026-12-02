Props of the `Tooltip` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/tooltip/Tooltip.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# content

- Type: `ReactNode` (required)
- Tooltip content shown while the trigger is hovered or focused. Must be brief, supplementary text: never interactive content, an error, a required instruction, or information available only on hover.

# children

- Type: `ReactNode` (required)
- The trigger element the tooltip describes.

# placement

- Type: `Placement` (optional)
- Preferred placement relative to the trigger. Defaults to "top".
