---
"@toutpt/lumen-react": minor
---

Add a `Popover` component: a trigger-anchored floating panel built on `@base-ui/react/popover` primitives that can contain interactive content (unlike `Tooltip`). Props: `children` (trigger), `content` (popover body), `placement` (default `"bottom"`), and `noPadding` (strips padding and border for custom composed content while keeping background, radius, shadow, and z-index). Styled with `surface-container`/`on-surface` semantic tokens, a 1px `outline-strong` border, and the `shadow.overlay` elevation token.
