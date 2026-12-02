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
        <p style={{ margin: 0 }}>
          The dialog is modal: focus is trapped inside and Escape closes it.
        </p>
      </DialogContent>
      <DialogActions>
        <Button variant="primary">Got it</Button>
      </DialogActions>
</Dialog>
```
