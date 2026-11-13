# TextInput

When to use: collecting a single-line value (`multiline` renders a `<textarea>`). Persistent visible label, helper/error text via `aria-describedby`, `aria-invalid` when error text is present, "(required)" text cue. A placeholder is never the only label. Spec: `specs/components/text-input.md`.

```tsx
import { TextInput } from "@toutpt/lumen-react";

<TextInput label="Email" type="email" required errorText={errors.email} onChange={setEmail} />
<TextInput label="Notes" multiline helperText="Max 500 characters" />
```
