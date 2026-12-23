# Layout

Tokens: `spacing.*` in each `tokens/*.json` theme file. Values are shared across validation themes except `spacing.focus-offset` in `tokens/high-contrast.json` (4px).

## Scale

Web controls use two rhythms under the same token names. Native platforms use the touch rhythm.

Coarse-pointer (touch) rhythm — the values held in each theme file's `spacing.*` group:

| Token               | Value | Use                                                                         |
| ------------------- | ----- | --------------------------------------------------------------------------- |
| `xs`                | 4px   | Icon padding, hairline offsets                                              |
| `sm`                | 8px   | Tight control padding, gaps between related icons                           |
| `md`                | 16px  | Default inset, list padding, page gutter start                              |
| `lg`                | 24px  | Control group gap                                                           |
| `xl`                | 32px  | Wide toolbar inset                                                          |
| `2xl`               | 48px  | Screen-level padding on large canvases                                      |
| `3xl`               | 64px  | Hero / empty-state isolation                                                |
| `target`            | 44px  | Min height/width of hit targets                                             |
| `gutter` / `margin` | 16px  | Grid gutter and page margin (increase on huge windows using the same scale) |

Fine-pointer (compact) rhythm — the web default, a 2-based grid:

| Token               | Value |
| ------------------- | ----- |
| `xs`                | 2px   |
| `sm`                | 4px   |
| `md`                | 8px   |
| `lg`                | 16px  |
| `xl`                | 24px  |
| `2xl`               | 32px  |
| `3xl`               | 48px  |
| `gutter` / `margin` | 8px   |
| `target`            | 32px  |

`none` (0), `grid-columns` (12), `content-max` (1200px), and `focus-offset` are identical in both rhythms. The two-rhythm split is an explicit exception to the single-rhythm rule; components consume `spacing.*` tokens only, so the switch requires no component code change.

## Density

Set `data-lumen-density="comfortable"` on the element with `data-lumen-theme` to use the touch rhythm even with a fine pointer. With `compact` or no attribute, follow the pointer. Coarse pointers always use the touch rhythm and 44px targets.

## Content spacing

Content spacing stays fixed regardless of pointer or density. Use these `spacing.*` tokens instead of the adaptive control scale:

| Token               | Value | Use                            |
| ------------------- | ----- | ------------------------------ |
| `content-field`     | 16px  | Gap between form fields        |
| `content-card`      | 24px  | Card inset                     |
| `content-workspace` | 32px  | Workspace inset                |
| `content-section`   | 48px  | Gap between sections           |
| `content-turn`      | 32px  | Gap between conversation turns |

## Grid

- Large canvas: 12 columns, max content width `content-max` (1200px), centered, with `margin` outside.
- Medium: 8 columns.
- Narrow (phone / snapped Windows): 4 columns, edge-to-edge with `margin` 16px plus safe inset.

Columns and gutters are layout, not a requirement to use CSS Grid on every native screen. Stack + spacing tokens are valid if rhythm matches.

## Container sizes

Tokens: `container.*` in each `tokens/*.json` theme file (identical in every theme — they are layout constants, like `content-max`). On web they generate `--lumen-container-<key>` CSS variables.

| Token       | Value  | Use                                                                      |
| ----------- | ------ | ------------------------------------------------------------------------ |
| `page-sm`   | 840px  | Max width of a narrow page container (matches the `expanded` breakpoint) |
| `page-lg`   | 1200px | Max width of a full page container (matches `content-max`)               |
| `modal-sm`  | 400px  | Compact dialog (confirmations, small forms)                              |
| `modal-md`  | 560px  | Default dialog width                                                     |
| `modal-lg`  | 800px  | Wide dialog (tables, multi-step flows)                                   |
| `modal-xl`  | 1024px | Extra-wide dialog (dense tables, side-by-side content)                   |
| `modal-xxl` | 1280px | Largest fixed-width dialog                                               |
| `panel-sm`  | 320px  | Narrow side panel                                                        |
| `panel-md`  | 480px  | Default side panel (detail pane, inspector)                              |
| `panel-lg`  | 640px  | Wide side panel                                                          |
| `card-sm`   | 320px  | Small card in a grid                                                     |
| `card-md`   | 480px  | Default card max width                                                   |
| `card-lg`   | 720px  | Large feature card                                                       |

Apply a container token as `max-width` (page, card) or `width` (modal, panel). Containers never exceed their token; do not hardcode pixel widths for pages, dialogs, panels or cards.

## Breakpoints (web and large Windows)

Informative, not tokens (the token files have no breakpoint group):

| Name     | Min width | Columns |
| -------- | --------- | ------- |
| compact  | 0         | 4       |
| medium   | 600px     | 8       |
| expanded | 840px     | 12      |

Android uses window size classes with the same intent. Do not hide essential actions only on compact.

## Alignment and grouping

- Related controls: at least 8px apart (`md` compact, `sm` touch). Unrelated control groups: `lg`.
- One primary button per card or dialog footer. Footer actions: secondary/quiet left or dismiss, primary right in LTR (reverse in RTL).
- Cards: one nesting level. Prefer lists plus section headers over card-in-card.

## Safe areas and chrome

- Reserve system bars, notches, taskbars, and IME.
- Sticky headers must not cover focus rings (`focus-offset`).
- Scroll containers need a way to reach the first and last focusable control.

## RTL

Mirror start/end padding, icons that imply direction, and grid flow. Do not mirror brand logos or media that are not directional.
