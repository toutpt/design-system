# Validation themes

DESIGN.md has no `themes` token group. Each OEM or mode is a **complete kit** (front matter + sections) with the **same token names** as the root [`DESIGN.md`](../DESIGN.md).

| Directory | Kit name | What it proves |
| --- | --- | --- |
| (repo root) | Lumen Reference | Baseline light OEM shell |
| `dark/` | Lumen Dark | No hardcoded light surfaces or dark text |
| `high-contrast/` | Lumen High Contrast | Contrast, focus, shape tokens, non-color state |
| `oem-warm/` | Lumen OEM Warm | Brand hue, typeface, and radius are data |

## Adding a theme

1. Copy `DESIGN.md` from the repo root into `themes/<id>/DESIGN.md`.
2. Change `name`, `description`, and **values only**.
3. Keep every required token listed in [`specs/01-theming-contract.md`](../specs/01-theming-contract.md).
4. Keep component **keys** and `{token}` references identical.
5. Run `npm run lint` and add screenshots under `screenshots/themes/<id>/`.

Do not fork component anatomy per OEM. If an OEM needs a new component, add it to the shared spec first, then to every kit.

## Pointer-adaptive spacing

`themes.css` applies the Lumen spacing scale as two rhythms under the same
`--lumen-space-*` names:

1. **Default (fine pointer, mouse/trackpad):** compact 2-based rhythm
   (`xs` 2px … `3xl` 48px, `gutter`/`margin` 8px, `target` 32px).
2. **`@media (pointer: coarse)` (touch):** the original 4/8 rhythm —
   byte-identical to the values held in each DESIGN.md `spacing.*` table.

Components must keep consuming `var(--lumen-space-*)` only. They never
duplicate spacing pixel values and need no code change when the pointer mode
switches. See `specs/03-layout.md` and `specs/02-accessibility.md` for the
normative tables and the target-size exception.
