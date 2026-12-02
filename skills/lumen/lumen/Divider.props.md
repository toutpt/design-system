Props of the `Divider` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/divider/Divider.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# orientation

- Type: `"horizontal" | "vertical"` (optional)
- Direction of the separator. `"horizontal"` (default) renders a native `<hr>`; `"vertical"` renders a `<div role="separator">` with `aria-orientation="vertical"`.

# label

- Type: `string` (optional)
- Optional accessible name for the separator (`aria-label`). When provided, the separator is exposed to assistive technology with that name; without it the separator is unnamed.
