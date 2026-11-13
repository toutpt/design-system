---
"@toutpt/lumen-react": minor
---

Add a `defaults` namespace of styled-by-default components wrapping native HTML elements: `Button`, `Checkbox`, `Input`, `Select`, `Option`, `Ul`, `Li`, `Dialog`, `Form`, `Popover`, `Tooltip`, and `Hr`. Their props omit `className` and `style`, so styling is fixed to the design tokens. `Popover` and `Tooltip` are built on `@floating-ui/react` (new dependency). Each component ships with a Storybook story under `Defaults/*`.
