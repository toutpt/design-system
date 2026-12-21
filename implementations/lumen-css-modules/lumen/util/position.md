# Position

When to use: import the `Position` class map from `@toutpt/lumen-css-modules` and apply its keys as class names. Utilities consume `--lumen-*` custom properties; load a Lumen theme stylesheet first.

```tsx
import { Position } from "@toutpt/lumen-css-modules";
```

## Inset and negative offsets

- `inset-0` pins all four sides; `inset-s|m|l|xl` insets all sides by the `--lumen-space-sm|md|lg|xl` token.
- `-top-*`, `-right-*`, `-bottom-*`, `-left-*` (`s|m|l|xl`) push an absolutely positioned element _outside_ its relative parent by the token size. They use logical properties, so `-right-*` / `-left-*` flip in RTL.
- Use them to anchor a status dot or badge on a corner: parent `relative`, plus a wrapper `div` that is `absolute` with one block-axis and one inline-axis offset. Lumen React components do not accept `className`, so put the positioning classes on the wrapper, never on the component.

```tsx
<div className={clx("relative", "flex", "w-fit")}>
  <Button>Notifications</Button>
  <div className={clx("absolute", "-top-s", "-right-s")}>
    <StatusDot variant="info" label="New" />
  </div>
</div>
```
