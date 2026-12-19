Props of the `Button` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/button/Button.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Button items do not shrink in flex layouts; the containing row should wrap or scroll when space is limited.

Inherits: `extends Omit<ComponentPropsWithoutRef<"button">, "className" | "style">`.

Excluded (typed `never`): `className`, `style`.

# variant

- Type: `ButtonVariant` (optional)
- Visual variant. Defaults to "secondary". Secondary uses the container surface with a strong outline. Primary is the single highest-priority action in a region and is never recolored to indicate a destructive action; quiet has no border and uses the default body background (`surface`) with the default body text color (`on-surface`). The deprecated `tertiary` value is automatically rendered as `quiet`. Primary-destructive is a filled error-colored action for irreversible deletions used as the main action of a region; secondary-destructive is the outlined destructive alternative for a deletion that is one possible action among others.

# icon

- Type: `ReactNode` (optional)
- Optional leading icon rendered in a 20px slot. It is decorative (aria-hidden) because the visible label already conveys the action. Icon-only actions use an icon button, not a labeled button.

# loading

- Type: `boolean` (optional)
- Loading state: replaces the visible label with a progress indicator while retaining the accessible name and the full target size. A loading button cannot be activated.

# children

- Type: `ReactNode` (required)
- Visible label text, rendered in label-lg. Must be nonempty.

**Types**

- `ButtonVariant` = `"primary" | "secondary" | "quiet" | "tertiary" | "primary-destructive" | "secondary-destructive"` (`"tertiary"` deprecated: auto-migrated to `"quiet"`)
