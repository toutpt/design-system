# Text input

Text inputs collect a single-line value. Multiline entry follows the same
label, error, and focus rules.

## YAML keys

- `input` (+ `focus`, `disabled`, `error`)

## Anatomy and behavior

- Use the appropriate native `<input>` or `<textarea>` and a persistent,
  programmatically associated visible label. A placeholder is never the only
  label.
- Field text uses `body-md`; controls are at least `spacing.target` high.
  Multiline controls are at least 88px high.
- Required fields say “(required)” or provide an equivalent text cue.
- Helper and error text use `caption` and are associated through
  `aria-describedby`. Invalid state also sets `aria-invalid="true"`.
- Errors are readable text; do not rely on border color alone. Use the
  error-container/on-error-container pair or inline error text and an icon.
- Focus uses a 2px `focus-ring` outline. Disabled controls expose the native
  disabled state and do not accept input.

## Evidence

Capture the input examples in all four kits as
`screenshots/components/text-input/{theme}-showcase.png`.
