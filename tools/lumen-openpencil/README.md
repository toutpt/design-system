# Lumen OpenPencil pilot

The editable library is [Lumen.fig](https://github.com/toutpt/design-system/releases/download/%40toutpt/lumen-layout%400.1.3/Lumen.fig). Each page demonstrates one Theme and Density pair. Button, TextInput and Dialog are component sets. Edit labels directly. Dialog uses nested Confirm and Dismiss instances. Its masters live below the Dialog set.

Save the release download as `implementations/openpencil/Lumen.fig` before editing. The pilot asset belongs to release `@toutpt/lumen-layout@0.1.3`. Its SHA-256 is `081b0cac6a744d6c68d9d22033f398ca4f075f73f0f61261313648c413c4bdad`. The library and all generated review evidence stay local. For a fresh build without the download, replace the sync command below with `node library.mjs design`.

## Reproduce

From the repository root, install the pinned environment with `asdf install` where available. Then run the following.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm storybook:build
pnpm --filter @toutpt/lumen-openpencil exec playwright install chromium --only-shell
cd tools/lumen-openpencil
node capture.mjs
node library.mjs sync
node library.mjs check
node pilot.test.mjs
node desktop.mjs
node review.mjs
```

OpenPencil 0.19.0 must be running for desktop export. Enable the HTTP MCP server with document scope. Allow access to the disposable copy when prompted. On Linux the client reads the runtime discovery file. Elsewhere set `OPENPENCIL_MCP_DISCOVERY_PATH` to the local mcp.json. No token belongs in the repository. Desktop checks open and discard a temporary copy. Save any designer work before updating the library on disk.

Use `node library.mjs design` after capture to create the file from scratch or refresh all managed layers. Sync alone updates token tables. Design updates layers by page, set, variant and layer name. Renaming a managed layer detaches it from this mapping. Avoid editing generated fields in place if they must survive a refresh. Other layers are preserved. Dialog refreshes its shared action and dismiss masters.

Desktop measurements include an export timestamp and the SHA-256 of the library copy opened by OpenPencil. Comparison rejects missing or mismatched checksums. After changing the library, rerun the entire desktop export before rebuilding the full report.

For a focused iteration use an exact case key or unique fragment. The following example changes only the primary focus cases.

```sh
node capture.mjs button-primary-focus
node library.mjs design button-primary-focus
node desktop.mjs button-primary-focus
node compare.mjs button-primary-focus
```

Register `node /absolute/path/to/tools/lumen-openpencil/mcp.mjs` as a stdio MCP server. The browser tool capture_story accepts a key from its schema. compare_story returns the measurements and three images. Follow the [agent skill](../../skills/lumen-openpencil/SKILL.md) for the correction loop. A failed comparison exits nonzero. After resolving cases, regenerate the full evidence before publishing.

## Mapping and limits

- Each DTCG path becomes a slash-separated variable. References keep variable IDs. Duplicate names, cycles and missing references fail sync. The four modes share a Theme collection. Density contains the spacing keys whose compact CSS values differ from touch tokens. Focus offset remains theme-specific. Generated Reference CSS supplies compact values.
- Colors, radii, padding, gaps, minimum targets, font sizes, border weight and paint, Dialog max width and shadow fields use bindings. Composite borders and shadows split into fields. Widths are CSS pixels. Durations are milliseconds. Easing arrays and em spacing are stored as strings without behavioral bindings.
- Font stacks are retained as strings. Text uses the first face, numeric weight and computed line height at authoring time. Those three properties require regeneration when typography changes. A mode switch alone cannot update them. Keep Inter and Source Sans 3 available. Native focus auto outlines, the spinner arc, warning and close glyphs are approximations. The inset Button contrast line uses a measured single device pixel at 1x.
- The matrix covers five Button variants, primary hover, press, focus and long text, loading and disabled, five single-line TextInput cases, and the default Dialog at two viewport widths. It excludes optional leading icons, non-primary interactive permutations, multiline, label-free fields, other Dialog sizes, interactive behavior and animation.
- Browser capture uses 1x Chromium, 700px height, reduced motion, bundled fonts, story defaults and the recorded argument override. Touch uses comfortable density on a fine pointer. Matching stylesheet rules are candidates for the computed properties and can include overridden declarations.
- Pixel scoring uses the component border box. Transparent export pixels are composited on the theme surface. Exterior shadows and overflow outlines require separate review. The sheets retain the full desktop export. Geometry checks compare outer size and matched immediate children with a 1px tolerance. The tests inject 2px shifts and a missing binding. The live desktop probe edits a label and changes a bound color independently.

## Pilot review

The December 27, 2026 desktop rerun passed all 144 comparisons against the released library with unchanged thresholds. Both High Contrast primary Button keyboard-focus exports showed the corrected 3px inset on all sides. The results below come from the 12:29 UTC desktop exports for `react-components-button--primary`.

| Density | Geometry error | Mean channel error | 2×2 block mean error | Pixels over 64 |
| ------- | -------------: | -----------------: | -------------------: | -------------: |
| Compact |            0px |             14.861 |               11.329 |         12.80% |
| Touch   |            0px |              9.488 |                7.233 |          8.17% |

Run `node headless.mjs` after capture to independently render the saved file with OpenPencil Skia, using bundled Inter and local Source Sans 3. It reads stored bounds, so it cannot replace desktop reflow testing. All 144 final headless comparisons in `skia-results.json` passed, including the corrected focus rows in `focus-recheck.png`. Review the High Contrast corners and native outlines visually. They still differ slightly.

The initial raw thresholds of 12 mean channel levels and 12% of pixels changing by over 64 levels flagged eight additional, geometrically aligned text cases. Inspection showed different glyph rasterization on compact labels. Calibration allows 16 mean levels and 14.5% changed pixels, with an additional limit of 12 on mean absolute error after averaging signed RGB differences in 2×2 blocks. These thresholds were calibrated on the pilot itself. They need independent validation before wider use. The earlier 2px inset failed these same thresholds.

The desktop edit grew the Reference compact Button from 114 to 235px. Chromium grew from 114 to 240px. The separate long-label variant matches its captured dimensions. The live edit therefore demonstrates resizing with a 5px discrepancy. The color edit changed the export, and the structural tests verify aliases, repeat imports, missing bindings and a one-story repair with identical restored pixels and preserved designer edits.

Keep the pilot scoped to these three components until the live width and approximate glyphs have been reviewed.
