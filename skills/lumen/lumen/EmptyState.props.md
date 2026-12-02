Props of the `EmptyState` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/empty-state/EmptyState.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# icon

- Type: `ReactNode` (optional)
- Optional decorative icon glyph (a 48px icon). Redundant with the visible title and description, so the icon container is `aria-hidden`.

# title

- Type: `ReactNode` (required)
- Headline of the empty state, rendered as an `<h2>` with the `headline-sm` role. The empty-state `<section>` is labelled by this heading (`aria-labelledby`), so it forms a named region. Place the component in the document so the heading level fits the surrounding outline.

# children

- Type: `ReactNode` (required)
- Description text under the title (`body-md`, `on-surface-variant`).

# action

- Type: `ReactNode` (optional)
- Optional action slot (for example a Button), rendered under the description. Render interactive elements as real links/buttons; the empty state itself stays noninteractive.
