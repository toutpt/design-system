Example usage of `StatusDot` (`@toutpt/lumen-react`). Self-contained file; maintain with an LLM from `implementations/web/src/stories/StatusDot.stories.tsx`.

import { StatusDot } from "@toutpt/lumen-react";

```tsx
<StatusDot variant="success" label="Online" />
```

Anchored on the corner of another element with the position utilities from `@toutpt/lumen-css-modules` (positioning classes go on a wrapper, never on the component):

```tsx
<div className={clx("relative", "flex", "w-fit")}>
  <Avatar name="Ada Lovelace" />
  <div className={clx("absolute", "-top-s", "-right-s")}>
    <StatusDot variant="info" label="New" />
  </div>
</div>
```
