# Pagination

When to use: moving through pages within one result set. `<nav aria-label="Pagination">` with previous/next buttons (explicit accessible names, directional chevrons mirrored for RTL), windowed numbered page buttons, `aria-current="page"` plus a filled shape on the current page, ellipsis gaps as non-interactive spans. Spec: `specs/components/pagination.md`.

```tsx
import { Pagination } from "@toutpt/lumen-react";

<Pagination currentPage={page} totalPages={42} onPageChange={setPage} />
```
