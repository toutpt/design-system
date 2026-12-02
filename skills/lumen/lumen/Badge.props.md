Props of the `Badge` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/badge/Badge.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# count

- Type: `number` (optional)
- Unread/pending count. When provided and greater than 0, the badge renders the number in a pill; counts above 99 display as "99+". When omitted or 0, no count is rendered.

# dot

- Type: `boolean` (optional)
- Renders a small dot instead of a number, for "something new" without a count. The dot is a visual cue only — pair it with adjacent text so the state is never conveyed by color/shape alone (see spec.md).
