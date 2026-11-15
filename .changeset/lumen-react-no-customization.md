---
"@toutpt/lumen-react": major
---

Make `@toutpt/lumen-react` components non-customizable: remove the `className` prop from `AccordionPanel`, `Banner`, `Checkbox`, `ChevronIcon`, `Pagination`, `Select`, `TextInput`, and `TreeItem`, and enforce the restriction at the TypeScript level (`className?: never; style?: never;` on composite props, `Omit<…, "className" | "style">` on native-element wrappers). Styling is now exclusively through the design-system theme tokens.
