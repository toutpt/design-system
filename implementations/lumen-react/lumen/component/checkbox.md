# Checkbox

When to use: selecting any number of independent options. Native `<input type="checkbox">` wrapped with its label in a `<label>` so clicking the text toggles; the label is optional — pass `aria-label` for an aria-label-only control; the check/dash glyph shape conveys state (never color alone); `indeterminate` sets the native property and shows a dash. Spec: `src/checkbox/spec.md`.

```tsx
import { Checkbox } from "@toutpt/lumen-react";

<Checkbox label="Enable notifications" checked={on} onChange={setOn} />
<Checkbox label="Select all" indeterminate={someSelected} />
<Checkbox aria-label="Select row" checked={selected} onChange={setSelected} />
```
