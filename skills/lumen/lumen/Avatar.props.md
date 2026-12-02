Props of the `Avatar` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/avatar/Avatar.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# src

- Type: `string` (optional)
- Image URL of the person. When provided, an `<img>` is rendered inside the circular container; otherwise initials derived from `name` are shown.

# alt

- Type: `string` (optional)
- Text alternative for the image. Provide it whenever `src` is set; it becomes the accessible name of the avatar. When omitted or empty, the person's `name` is used as the accessible name instead.

# name

- Type: `string` (required)
- The person's full name. Used to derive 1–2 uppercase initials when no image is rendered, and as the fallback accessible name.

# size

- Type: `"sm" | "md" | "lg"` (optional)
- Visual size of the circle. Maps to spacing tokens: `sm` = `space.lg` (24px), `md` = `space.xl` (32px, default), `lg` = `space.2xl` (48px).
