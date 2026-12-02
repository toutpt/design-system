Props of the `Panel` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/panel/Panel.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# heading

- Type: `ReactNode` (optional)
- Optional heading content, rendered in the heading band at the top of the panel. May be plain text or a heading element (`h1`–`h6`); the heading band normalizes the font size regardless of the heading level used. When a title is provided via `title`, the panel `<section>` is labelled by that title (`aria-labelledby`), so the panel forms a named region.

# title

- Type: `ReactNode` (optional)
- Optional title rendered as an `<h3>` inside the heading band. When provided, the panel `<section>` is labelled by this heading. Place the panel in the document so the heading level fits the surrounding outline.

# children

- Type: `ReactNode` (required)
- Main panel content (the body slot below the heading band).
