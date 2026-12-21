Props of the `StatusDot` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/status-dot/StatusDot.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# variant

- Type: `"success" | "alert" | "info" | "warning"` (optional, default `"info"`)
- The state the dot communicates. Maps to the semantic colors `success`, `error`, `info` and `warning`.

# label

- Type: `string` (optional)
- Accessible name of the state (e.g. "Online"). When provided the dot renders with `role="img"` and `aria-label`; when omitted it is decorative (`aria-hidden`), so pair it with adjacent text. Color must never be the only cue.
