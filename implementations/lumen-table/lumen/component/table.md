# LumenTable

When to use: displaying tabular data with sorting, filtering, row selection and pagination. Built on `@tanstack/react-table` (headless) and styled only with `--lumen-*` semantic tokens via CSS modules — no MUI. Sort state is exposed through `aria-sort` on the header cell and the sort icon shape (never color alone); selection uses native checkboxes with `aria-label`. Spec: none yet — `specs/components/table.md` does not exist in the design-system repo.

```tsx
import { LumenTable } from "@toutpt/lumen-table";
import { createColumnHelper } from "@tanstack/react-table";

interface Person {
  name: string;
  age: number;
}
const columnHelper = createColumnHelper<Person>();
const columns = [
  columnHelper.accessor("name", { header: "Name" }),
  columnHelper.accessor("age", { header: "Age" }),
];

<LumenTable columns={columns} data={people} />;
```

For advanced control, create the instance yourself with `useLumenTable` (same options as `LumenTable` minus the render props) and pass `table` state/handlers through props. Controlled state works via `state` / `onSortingChange` / `onRowSelectionChange` / `onPaginationChange` / `onGlobalFilterChange`.
