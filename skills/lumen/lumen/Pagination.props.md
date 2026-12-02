Props of the `Pagination` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/pagination/Pagination.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# currentPage

- Type: `number` (required)
- Current page, 1-based. Clamped into [1, totalPages].

# totalPages

- Type: `number` (required)
- Total number of pages, 1-based. Values below 1 are treated as 1.

# onPageChange

- Type: `(page: number) => void` (optional)
- Called with the 1-based page when a page control is activated.

# disabled

- Type: `boolean` (optional)
- Disables the whole navigation; no control can activate.

# siblingCount

- Type: `number` (optional)
- Number of sibling pages shown on each side of the current page. Defaults to 1.
