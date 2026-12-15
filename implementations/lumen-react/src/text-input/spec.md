# Text input

Text inputs collect a single-line value. Multiline entry follows the same
label, error, and focus rules.

Inspiration: [shadcn/ui Input](https://ui.shadcn.com/docs/components/base/input)
and [Field](https://ui.shadcn.com/docs/components/base/field) (label above the
control, helper/error text below, focus ring, disabled treatment).

## YAML keys

- `input` (+ `focus`, `disabled`, `error`)

## Anatomy and behavior

- Use the appropriate native `<input>` or `<textarea>` with a persistent,
  programmatically associated visible label. The label may be omitted when an
  `aria-label` provides the accessible name (aria-label-only is valid); a
  placeholder is never the only label.
- The resting `borders.control` boundary contrasts at least 3:1 with the field and canvas.
- Field text uses `input-lg` (label-sized, body weight/leading) so single-line
  controls land exactly on `spacing.target` and align with buttons; controls
  are at least `spacing.target` high.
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
