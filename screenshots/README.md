# OpenPencil review evidence

Under `openpencil/`, sheets use `<theme>-<density>.png`. Columns show Storybook, the desktop export and the amplified absolute pixel difference. Rows follow the order of the matching entries in `results.json`. The two Dialog rows are 390 and 800 CSS pixels wide at the viewport.

`measurements.json` contains the DOM, font, interaction, viewport, geometry and binding evidence by case key. Each node’s rule numbers index the shared CSS rules array. `live.json` records edits on a disposable desktop copy.

Individual files are regenerated locally as `<component>-<story>-<state>-<viewport>-<theme>-<density>` with suffixes `.json`, `.fig.json`, `.story.png`, `.fig.png` and `.diff.png`. All generated evidence stays local.

The eight sheets and results.json record the complete desktop run after the High Contrast focus correction. skia-results.json records the independent final render. In focus-recheck.png the middle column comes from the corrected file rendered by OpenPencil Skia. Rows run from Reference through Dark, High Contrast and OEM Warm, compact then touch.
