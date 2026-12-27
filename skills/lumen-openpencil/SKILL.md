---
name: lumen-openpencil
description: Maintain the Lumen OpenPencil pilot from DTCG tokens, Storybook and React anatomy. Use for token sync, component revisions, desktop comparisons and editability review.
---

# Lumen OpenPencil pilot

The four DTCG tables define values. Storybook defines visual expectations. The component spec, TSX and CSS define anatomy and states. The editable Lumen.fig and the private lumen-openpencil tool are the working files.

1. Build the workspace and static Storybook with pnpm. Start the desktop MCP server and verify document scope. Register the private tool's mcp.mjs as a Node stdio server. Keep credentials in OpenPencil discovery. Work on a clean copy with designer edits saved.
2. Select a case key from the capture_story schema. Call capture_story to get the stabilized 1x browser image, computed styles, matching CSS rules and bounds. Check loaded fonts and keyboard focus. Inspect the corresponding specification, implementation and existing OpenPencil layers before editing.
3. From tools/lumen-openpencil run node library.mjs sync for token changes or node library.mjs design KEY for one captured case. A key fragment selects all matches. Preserve named layers, instance links and designer-owned siblings. Review the diff before rewriting shared Dialog masters. Check editable text, independent Theme and Density modes, resizing and bindings with node library.mjs check and node pilot.test.mjs.
4. Call compare_story for the same key. Inspect the Storybook image, OpenPencil export, difference image and geometry. Check focus, text baselines, spacing, clipping and color roles. Correct the source mapping and regenerate only affected cases. Stop on success or after three attempts per case. Record outstanding differences for human review. Keep thresholds fixed during retries.
5. For a full run, capture all cases, export with desktop.mjs and regenerate evidence with review.mjs. Read live.json for the actual label and variable edits. Review unsupported mappings and missing coverage before expanding the library.
