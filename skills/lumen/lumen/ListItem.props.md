Props of the `ListItem` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/list-item/ListItem.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# title

- Type: `ReactNode` (required)
- Row title. Rendered in `body-md`; the row's primary text.

# description

- Type: `ReactNode` (optional)
- Optional secondary description under the title, `body-sm` in `on-surface-variant`.

# leading

- Type: `ReactNode` (optional)
- Optional leading slot (media or icon) at the inline start of the row.

# trailing

- Type: `ReactNode` (optional)
- Optional trailing slot (icon, badge, action hint) at the inline end of the row.

# selected

- Type: `boolean` (optional)
- Selected state (`list-item-selected`): tonal surface plus a start bar (non-color cue) and `aria-current`.

# disabled

- Type: `boolean` (optional)
- Disabled state: cannot activate, uses disabled tokens.

# href

- Type: `string` (optional)
- When set, the row renders a semantic `<a>` that navigates to this URL. When omitted, the row renders a `<button type="button">` that performs an action. Do not put both roles on one row.

# target

- Type: `"_self" | "_blank" | "_parent" | "_top" | string` (optional)
- Native anchor `target` attribute. Only meaningful with `href`.

# rel

- Type: `string` (optional)
- Native anchor `rel` attribute. Only meaningful with `href`.

# onClick

- Type: `(event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void` (optional)
- Click handler for both the link and the button role.

# id

- Type: `string` (optional)
- Id of the row control.
