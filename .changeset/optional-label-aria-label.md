---
"@toutpt/lumen-react": minor
---

Make `label` optional on all form inputs (`TextInput`, `Select`, `Checkbox`, `Radio`, `Switch`, and the `RadioGroup` `legend`) and add an `aria-label` prop to each. Aria-label-only usage is valid: when no visible label is rendered, `aria-label` provides the accessible name on the underlying control (or the `<fieldset>` for `RadioGroup`).
