---
"@toutpt/lumen-react": minor
"@toutpt/lumen-baseui-css": patch
---

Add a `form` pattern to the knowledge base (`lumen pattern form`): react-hook-form is the required way to manage form state and validation in React apps, composed with Base UI `Form`/`Field` primitives and Lumen style maps. The pattern documents the standard field gap (`spacing.lg` via `FormStyle.Form`), token-based group spacing, the one-primary-submit-plus-cancel action footer, `register`/`Controller` usage, and `Field.Error` error rendering, with basic examples. The Base UI `form` component doc now cross-references the pattern.
