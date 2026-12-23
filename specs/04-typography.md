# Typography

Roles are defined in the `typography` group of `tokens/*.json`. Implementations map roles to platform text styles, not to raw `TextView` sizes in screens.

## Roles

| Role               | Size (reference) | Weight | Typical use                                          |
| ------------------ | ---------------- | ------ | ---------------------------------------------------- |
| `display`          | 40px             | 600    | Rare marketing/hero                                  |
| `headline-lg`      | 32px             | 600    | Screen title on large canvases                       |
| `headline-md`      | 24px             | 600    | Screen title default                                 |
| `headline-sm`      | 20px             | 600    | Nested panel title                                   |
| `title-md`         | 16px             | 600    | Card/dialog title                                    |
| `body-lg`          | 18px             | 400    | Long-form lead                                       |
| `body-md`          | 16px             | 400    | Default UI copy                                      |
| `body-sm`          | 14px             | 400    | Secondary copy, dense tables                         |
| `body-prose`       | 16px             | 400    | Long-form reading and conversation, line height 1.65 |
| `label-lg`         | 14px             | 600    | Buttons, tabs, field labels                          |
| `label-md`         | 12px             | 600    | Chips, badges                                        |
| `label-navigation` | 14px             | 500    | Navigation items, line height 1.5                    |
| `caption`          | 12px             | 400    | Meta, timestamps                                     |
| `code`             | 14px             | 400    | Code blocks and terminal output                      |
| `code-inline`      | 14px             | 400    | Monospace fragments in prose, line height 1.5        |

Minimum readable UI copy is `body-sm` (14px). Helper text may use `caption` if contrast is AA.

## Families

Each theme assigns a distinct family per use case: a display face for headings, a text face for body/labels, and a monospace face for code.

- Reference / dark / high-contrast: **Sora** (display/headlines) + **Inter** (title/body/labels/caption) + **JetBrains Mono** (`code`). High-contrast keeps the same faces at weight 700.
- OEM warm: **Source Serif 4** (display/headlines) + **Source Sans 3** (title/body/labels/caption) + **Source Code Pro** (`code`).
- All faces are OFL-licensed. Fallback chain must include a metric-similar sans (and serif when used); the `code` chain must end in a generic `monospace`. Tests should fail if the OEM face never loads and the fallback silently wins (see theming contract).

License OEM fonts in the implementation repo, not in this spec repo, unless the license allows.

## Metrics

- Unitless `lineHeight` multiplies `fontSize`. `code-inline` shares the `code` family and monospace fallback.
- Truncation: one-line titles may ellipsize; body copy wraps. Never truncate error text.
- Tabular numbers for data: enable via `fontFeature` when introduced; until then, use the platform tabular-nums flag without changing roles.

## Dynamic type

- Android: map roles to Material type scale / scalable SP, not raw PX.
- Windows: honor text scaling in Settings.
- Web: `rem` based on user font size; do not lock `html { font-size: 10px }` hacks that break zoom.

## Hierarchy

Maximum two weights on a single dense toolbar. One `display` per view. Do not fake hierarchy with random colors; use on-surface vs on-surface-variant.

## Screenshots

`screenshots/typography/{theme}-type-ramp.png` — full ramp on `surface` and on `surface-container`.
