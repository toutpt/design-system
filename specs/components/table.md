# Table

Tables display sets of structured data in rows and columns and support
sorting, filtering, selection, and pagination. The reference implementation
is `@toutpt/lumen-table` (`LumenTable`), built headlessly on TanStack Table —
no UI-kit dependency.

Inspiration: [shadcn/ui Table](https://ui.shadcn.com/docs/components/base/table)
and [shadcn/ui Data Table](https://ui.shadcn.com/docs/components/base/data-table)
(TanStack Table based; column header with sort affordance, row hover, selected
row, empty state, bordered rounded container, caption-side pagination).

## YAML keys

- `table`
- `table-header`
- `table-row-hover`
- `table-row-selected`
- `table-row-disabled`

## Anatomy and behavior

- Use a native `<table>` with `<thead>`, `<tbody>`, and one `<th scope="col">`
  per column. The table has an accessible name (`aria-label`) and lives in a
  scrollable container for narrow viewports; the header row is not sticky
  unless the spec for a dense variant says so.
- Column headers that sort render a `<button>` covering the label plus a
  sort icon. The `<th>` carries `aria-sort` (`ascending` | `descending` |
  `none`); the icon arrow direction is the visual cue — color is never the
  only cue.
- Row selection renders a native `<input type="checkbox">` in a leading
  column, with `aria-label="Select row"` per row and `aria-label="Select all
  rows"` in the header; the header checkbox exposes `indeterminate` when some
  rows are selected. Selected rows set `aria-selected="true"` and a
  `data-state="selected"` visual state in addition to the checkbox.
- Empty and loading states render a single full-width row with readable text
  (`body-md`); they are never conveyed by blank space alone.
- Borders use `borders.outline` between rows and around the container; the
  container is `surface` with `rounded.md` and a `borders.outline` border. Header row uses
  `table-header` (surface-container, label-md). Body text is `body-md`; dense
  tables may use `body-sm` per the typography spec.
- Interactive elements inside the table (sort buttons, checkboxes, pagination)
  meet the `spacing.target` minimum and keep the 2px `focus-ring` focus
  appearance.
- Pagination inside a table follows the [Pagination](pagination.md) rules:
  previous/next buttons with explicit accessible names, page info text, and a
  rows-per-page `<select>` with an accessible label.
- A global filter input, when present, is a labelled text input following
  [Text input](text-input.md) rules, placed in a toolbar above the table.
- Do not use color alone for sorted, selected, or hover states; do not clip
  focus rings; support RTL by mirroring directional icons only.

## Evidence

Capture the sortable + selected-row example in all four kits as
`screenshots/components/table/{theme}-showcase.png`, plus an empty state as
`screenshots/components/table/{theme}-empty.png`.
