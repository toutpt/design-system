# Banner

When to use: page-level status messages (info, success, warning, error). The text label is always rendered and color is never the only state cue; the icon is aria-hidden. The `role` prop defaults to `"alert"` for the error variant and `"status"` otherwise. Spec: `specs/components/banner.md` (fetch with `gh api repos/toutpt/design-system/contents/specs/components/banner.md -H 'Accept: application/vnd.github.raw'`).

```tsx
import { Banner } from "@toutpt/lumen-react";

<Banner variant="error" onDismiss={dismiss}>Something failed</Banner>
```
