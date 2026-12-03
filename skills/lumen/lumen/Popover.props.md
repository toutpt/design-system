Props of the `Popover` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/popover/Popover.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# content

- Type: `ReactNode` (required)
- Popover body content. Unlike a tooltip, a popover CAN contain interactive content such as buttons, links, or form fields.

# children

- Type: `ReactNode` (required)
- The trigger element that toggles the popover.

# placement

- Type: `Placement` (optional)
- Preferred placement relative to the trigger. Defaults to "bottom".

# noPadding

- Type: `boolean` (optional)
- Removes the default padding and border so the popover body is a bare surface, useful when composing custom content (e.g. a menu list). The background, radius, shadow, and z-index are kept. Defaults to false.
