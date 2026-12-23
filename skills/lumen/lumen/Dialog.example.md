Example usage of `Dialog` (`@toutpt/lumen-react`). Self-contained file; maintain with an LLM from `implementations/web/src/stories/Dialog.stories.tsx`.

import {
Button,
Dialog,
DialogActions,
DialogContent,
DialogDescription,
DialogTitle,
} from "@toutpt/lumen-react";

```tsx
<Dialog open onOpenChange={() => {}}>
  <DialogTitle>Confirm action</DialogTitle>
  <DialogDescription>
    This dialog interrupts the current task to request a decision.
  </DialogDescription>
  <DialogContent>
    <p style={{ margin: 0 }}>The dialog is modal: focus is trapped inside and Escape closes it.</p>
  </DialogContent>
  <DialogActions>
    <Button variant="primary">Got it</Button>
  </DialogActions>
</Dialog>
```

Width presets come from the `container.modal-*` tokens via the `size` prop (`"sm" | "md" | "lg" | "xl" | "xxl" | "full-inline" | "full-screen"`, default `"md"`); the dialog never exceeds its token and stays responsive on narrow screens:

```tsx
<Dialog open size="lg" onOpenChange={() => {}}>
  <DialogTitle>Wide dialog</DialogTitle>
  <DialogContent>
    <p style={{ margin: 0 }}>Width: container.modal-lg (800px).</p>
  </DialogContent>
  <DialogActions>
    <Button variant="primary">OK</Button>
  </DialogActions>
</Dialog>
```

Let users step through the sizes with header buttons using `sizeUserControlled` (the size resets to `size` on each open):

```tsx
<Dialog defaultOpen size="md" sizeUserControlled>
  <DialogTitle>Project activity</DialogTitle>
  <DialogContent>
    <p style={{ margin: 0 }}>Use the header buttons to change the size of this dialog.</p>
  </DialogContent>
</Dialog>
```
