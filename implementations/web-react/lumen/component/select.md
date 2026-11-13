# Select

When to use: picking one option from a list. v1 is a styled native `<select>` (platform semantics over ARIA) with a persistent label, trailing chevron, helper/error text via `aria-describedby`, `aria-invalid` on error, and a "(required)" cue. Spec: `specs/components/select.md`.

```tsx
import { Select } from "@toutpt/lumen-react";

<Select label="Country" required placeholder="Choose…"
  options={[{ value: "fr", label: "France" }, { value: "de", label: "Germany" }]}
  onChange={setCountry} />
```
