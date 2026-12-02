Example usage of `Pagination` (`@toutpt/lumen-react`). Self-contained file; maintain with an LLM from `implementations/web/src/stories/Pagination.stories.tsx`.

`Pagination` is controlled: it needs `currentPage` and `onPageChange`.

```tsx
import { useState } from "react";
import { Pagination } from "@toutpt/lumen-react";

export function Demo() {
  const [page, setPage] = useState(1);
  return (
    <Pagination currentPage={page} totalPages={10} onPageChange={setPage} />
  );
}
```
