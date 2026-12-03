# Select

When to use: picking one option from a list. v1 is a styled native `<select>` (platform semantics over ARIA) with a persistent label (optional — pass `aria-label` for an aria-label-only field), trailing chevron, helper/error text via `aria-describedby`, `aria-invalid` on error, and a "(required)" cue. Spec: `src/select/spec.md`.

```tsx
import { Select } from "@toutpt/lumen-react";

<Select label="Country" required placeholder="Choose…"
  options={[{ value: "fr", label: "France" }, { value: "de", label: "Germany" }]}
  onChange={setCountry} />
<Select aria-label="Sort by" options={sortOptions} onChange={setSort} />
```
