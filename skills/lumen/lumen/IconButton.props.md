Props of the `IconButton` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/icon-button/IconButton.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Icon buttons do not shrink in flex layouts; the containing row should wrap or scroll when space is limited.

Inherits: `extends Omit<
    ButtonProps,
    "type" | "children" | "aria-label" | "className" | "style"
  >`.

Excluded (typed `never`): `className`, `style`.

# loading

- Type: `boolean` (optional, default `false`)
- Loading state: replaces the icon with a 20px spinner while keeping the accessible name and the full target size. Sets `aria-busy` and uses the native `disabled` attribute, so a focused button loses focus when loading starts. A loading icon button cannot be activated.

# children

- Type: `ReactNode` (required)
- The icon glyph (20px). Decorative to assistive technology: it is wrapped in an aria-hidden container, so the accessible name comes from `aria-label` alone.

# variant

- Type: `IconButtonVariant` (optional)
- Visual variant matching Button: "secondary" (surface-container fill with a strong outline, default), "primary" (filled), or "quiet" (no border, default body background with the default body text color). The deprecated `tertiary` value is automatically rendered as `quiet`.

**Types**

- `IconButtonVariant` = `"primary" | "secondary" | "quiet" | "tertiary"` (`"tertiary"` deprecated: auto-migrated to `"quiet"`)
