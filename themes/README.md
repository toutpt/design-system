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
