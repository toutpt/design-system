# Accordion

Accordions group related content into collapsible sections. Only one panel
may be open at a time unless the spec explicitly allows multiple expansion.

Inspiration: [shadcn/ui Accordion](https://ui.shadcn.com/docs/components/accordion)
(single-open compound sections, heading > button header + region panel,
rotating chevron indicator, arrow/Home/End header navigation).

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

## Evidence

Capture the expanded and collapsed states in all four kits as
`screenshots/components/accordion/{theme}-expanded.png` and
`screenshots/components/accordion/{theme}-collapsed.png`.
