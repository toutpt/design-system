Props of the `Card` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/card/Card.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# title

- Type: `ReactNode` (optional)
- Optional heading content, rendered in an `<h3>` at the top of the card. When provided, the card `<section>` is labelled by this heading (`aria-labelledby`), so the card forms a named region. Place the card in the document so the heading level fits the surrounding outline.

# children

- Type: `ReactNode` (required)
- Main card content (the body slot between heading and footer).

# footer

- Type: `ReactNode` (optional)
- Optional footer slot (actions, metadata, …) pinned to the bottom of the card. Render interactive elements here as real links/buttons; the card itself stays noninteractive.
