# Checkbox

When to use: selecting any number of independent options. Native `<input type="checkbox">` wrapped with its label in a `<label>` so clicking the text toggles; the check/dash glyph shape conveys state (never color alone); `indeterminate` sets the native property and shows a dash. Spec: `specs/components/checkbox.md`.

```tsx
import { Checkbox } from "@toutpt/lumen-react";

<Checkbox label="Enable notifications" checked={on} onChange={setOn} />
<Checkbox label="Select all" indeterminate={someSelected} />
```
