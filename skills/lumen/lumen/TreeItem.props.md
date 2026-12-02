Props of the `TreeItem` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/tree-item/TreeItem.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# label

- Type: `ReactNode` (required)
- Row label.

# depth

- Type: `number` (optional)
- Zero-based nesting depth; each level indents one `spacing.md`.

# expandable

- Type: `boolean` (optional)
- Shows a chevron disclosure triangle and exposes `aria-expanded`.

# expanded

- Type: `boolean` (optional)
- Expanded state of the disclosure chevron (down = expanded).

# selected

- Type: `boolean` (optional)
- Selected row: tonal surface plus a start bar (non-color cue).

# icon

- Type: `ReactNode` (optional)
- Leading icon slot (file/folder glyph). Decorative next to the label.

# trailing

- Type: `ReactNode` (optional)
- Trailing slot: badges, counts, inline actions.

# onToggle

- Type: `() => void` (optional)
- Disclosure toggle (folders). Used for row activation when no `onClick`.

# onClick

- Type: `() => void` (optional)
- Row activation (files). Takes precedence over `onToggle` when both are set.
