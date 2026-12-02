Props of the `Banner` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/banner/Banner.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# variant

- Type: `BannerVariant` (optional)
- Status variant. Defaults to "info".

# children

- Type: `ReactNode` (required)
- Text label. Always rendered; color is never the only cue.

# icon

- Type: `ReactNode` (optional)
- Supporting icon. Defaults to the variant icon. Pass `null` to hide it. Redundant with the visible text label, so it is aria-hidden.

# role

- Type: `"status" | "alert"` (optional)
- Live-region role. Defaults to "alert" for the error variant (urgent) and "status" for every other variant (nonurgent).

# onDismiss

- Type: `() => void` (optional)
- Renders a separately named dismiss button when provided.

**Types**

- `BannerVariant` = `"info" | "success" | "warning" | "error"`
