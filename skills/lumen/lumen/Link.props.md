Props of the `Link` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/link/Link.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Inherits: `extends Omit<ComponentPropsWithoutRef<"a">, "className" | "style">`.

Excluded (typed `never`): `className`, `style`.

# children

- Type: `ReactNode` (required)
- Link text. Keep it concise and descriptive of the destination; avoid empty or icon-only links without an accessible name.

# disabled

- Type: `boolean` (optional)
- Disabled link: removed from the tab order, announced as disabled via `aria-disabled`, and cannot be activated (clicks are prevented). Uses the disabled semantic tokens. A disabled link is generally omitted; keep it only when the unavailable destination must remain visible, and explain why in adjacent text.
