# Accordion

Accordions group related content into collapsible sections. Only one panel
may be open at a time unless the spec explicitly allows multiple expansion.

## YAML keys

- `accordion-header` (+ `hover`, `focus`, `disabled`)
- `accordion-content`
- `accordion-divider`

## Anatomy and behavior

- Use a heading element appropriate to the document outline for each section
  header, with the header itself as a button that controls the panel. The header
  **must** contain a visible label for accessibility.
- The header uses `surface-container`, `on-surface`, `label-lg`, and
  `spacing.md` padding. Height is `spacing.target` to meet minimum touch size.
- Content uses `surface-container`, `on-surface`, `body-md`, with
  `spacing.md` padding top and bottom.
- A `borders.outline` divider separates sections.
- An indicator icon (chevron) in the header rotates to reflect expanded
  (down) / collapsed (right) states. In RTL, mirror the chevron direction.
- Space and Enter toggle expansion; Escape collapses the current panel. Arrow
  Up/Down moves focus between headers and wraps at the ends. Home/End jumps to
  the first/last header.
- Expanded state applies to the header and content container. Focus ring uses
  `focus-ring` on the header button.
- Disabled sections cannot be toggled and use disabled tokens. Provide a
  non-color cue for disabled state.
- Support reduced motion: animate expansion/collapse only when not reduced.
- Do not rely on color alone to indicate expanded/collapsed state.

## Evidence

Capture the expanded and collapsed states in all four kits as
`screenshots/components/accordion/{theme}-expanded.png` and
`screenshots/components/accordion/{theme}-collapsed.png`.
