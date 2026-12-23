Props of the `Dialog` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/dialog/Dialog.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# open

- Type: `boolean` (optional)
- Controlled open state. When provided, the parent owns the state and must update it from `onOpenChange`. Leave undefined for uncontrolled usage.

# defaultOpen

- Type: `boolean` (optional)
- Initial open state when uncontrolled. Defaults to false.

# onOpenChange

- Type: `(open: boolean) => void` (optional)
- Called with the next open state on every open/close transition: the dismiss control, Escape (when dismissible), and native closes such as a `<form method="dialog">` submit inside the dialog.

# dismissible

- Type: `boolean` (optional)
- When false the dialog is not dismissible: Escape and the built-in dismiss control are suppressed, so an important confirmation can only be resolved through its explicit actions. Defaults to true.

# size

- Type: `"sm" | "md" | "lg" | "xl" | "xxl" | "full-inline" | "full-screen"` (optional)
- Initial size on each open, from the `container.modal-*` tokens: `"sm"` 400px, `"md"` 560px (default), `"lg"` 800px, `"xl"` 1024px, `"xxl"` 1280px. Fixed sizes never exceed their token and shrink to the viewport minus the page margin on narrow screens. `"full-inline"` fills the viewport width, `"full-screen"` fills width and height; both keep a small inset except below 600px, where they are edge to edge. Defaults to `"md"`.

# sizeUserControlled

- Type: `boolean` (optional)
- Shows decrease/increase icon buttons in the header that step through the presets in order (`sm, md, lg, xl, xxl, full-inline, full-screen`), one at a time. The button at an endpoint is disabled. The size resets to `size` whenever the dialog is reopened. Defaults to false.

# children

- Type: `ReactNode` (required)
- Dialog content, composed from the slots: `DialogTitle` (visible heading, associated via `aria-labelledby`), `DialogDescription` (associated via `aria-describedby` when present), `DialogContent`, and `DialogActions`.

**DialogTitleProps**

Excluded (typed `never`): `className`, `style`.

# children

- Type: `ReactNode` (required)
- Visible heading text. Rendered as an `<h2>` whose id is wired to the dialog's `aria-labelledby`, giving the dialog its accessible name.

**DialogDescriptionProps**

Excluded (typed `never`): `className`, `style`.

# children

- Type: `ReactNode` (required)
- Concise descriptive text. Rendered as a `<p>` whose id is wired to the dialog's `aria-describedby` while mounted.

**DialogContentProps**

Excluded (typed `never`): `className`, `style`.

# children

- Type: `ReactNode` (required)
- Body region of the dialog; scrolls when the dialog reaches its max height.

**DialogActionsProps**

Excluded (typed `never`): `className`, `style`.

# children

- Type: `ReactNode` (required)
- Action buttons. Offer one primary action per dialog and place it LAST in reading order (right in LTR); the row is end-aligned so reading order and visual order agree.

**DialogCloseProps**

Excluded (typed `never`): `className`, `style`.
