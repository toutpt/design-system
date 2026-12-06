# Accordion

Accordions group related content into collapsible sections. By default only
one panel may be open at a time; `type="multiple"` allows every panel to be
open at once.

Inspiration: [shadcn/ui Accordion](https://ui.shadcn.com/docs/components/accordion)
(single-open compound sections, heading > button header + region panel,
rotating chevron indicator, arrow/Home/End header navigation, and the
`type="single" | "multiple"` expansion modes).

## Expansion modes

- `type="single"` (default): `value`/`defaultValue`/`onValueChange` use a
  single section value (or `null`). Toggling the open section collapses it.
- `type="multiple"`: those props use a list of open section values.
  Toggling a section adds it to / removes it from the list, so all sections
  can be expanded at the same time.
- A standalone single show/hide section (no group) is served by
  `AccordionPanel`, not by a separate Collapsible component.

## Layout variants

- `variant` (default `"default"`) selects the layout strategy. The variant is
  orthogonal to `type`: both expansion modes work with either variant.
- `variant="default"` sizes sections by their content; the accordion grows
  with the open panels and the page scrolls.
- `variant="contained"` is for accordions living inside a **bounded
  container** (fixed height or a flex-limited parent). The containment
  contract:
  - The accordion root fills the bounded parent and never scrolls itself.
  - Every section header stays visible without scrolling, no matter how tall
    the open panels' content is.
  - Collapsed sections keep their natural header height (`flex: 0 0 auto`).
  - Open sections share the leftover vertical space equally
    (`flex: 1 1 0; min-block-size: 0`).
  - Only the open panels' content region (the `role="region"` element)
    scrolls (`overflow-y: auto`); collapsed panels stay hidden as usual.
- The contained rules in `accordion.module.css` use direct-child selectors
  only (`.Contained > .Item`, …), so a nested default Accordion inside an
  open contained panel keeps the default layout.
- With an unbounded (auto-height) parent, `block-size: 100%` resolves to auto
  and the contained variant degrades gracefully to the content-sized layout.


## YAML keys

- `accordion-header` (+ `hover`, `focus`, `disabled`)
- `accordion-content`
- `accordion-divider`

## Anatomy and behavior

- Each section renders a heading element (`h1`–`h6`, chosen with the
  `headingLevel` prop to fit the document outline) wrapping the header
  `<button>`, followed by the panel. The header **must** contain a visible
  label (`header` prop) for accessibility.
- The header uses `surface-container`, `on-surface`, `label-lg`, and
  `spacing.md` padding. Height is `spacing.target` to meet minimum touch size.
- Content uses `surface-container`, `on-surface`, `body-md`, with
  `spacing.md` padding top and bottom.
- A 1px divider in `outline` separates sections.
- An indicator icon (chevron) in the header rotates to reflect expanded
  (down) / collapsed (right) states. In RTL, mirror the chevron direction.
- Space and Enter toggle expansion; Escape collapses the current panel. Arrow
  Up/Down moves focus between headers and wraps at the ends. Home/End jumps to
  the first/last header. Disabled sections are skipped by arrow navigation.
- Expanded state applies to the header and content container (`data-open`).
  Focus ring uses `focus-ring` on the header button.
- Disabled sections cannot be toggled and use disabled tokens (native
  `disabled`, so they leave the tab order and are announced as unavailable).
  The chevron shape remains as a non-color cue.
- Support reduced motion: animate expansion/collapse only when not reduced.
- Do not rely on color alone to indicate expanded/collapsed state.
- `variant="contained"` composes the `Accordion` and `Contained` classes on
  the root element; no extra wrapper element is rendered (see "Layout
  variants" above).

## Evidence

Capture the expanded and collapsed states in all four kits as
`screenshots/components/accordion/{theme}-expanded.png` and
`screenshots/components/accordion/{theme}-collapsed.png`.
