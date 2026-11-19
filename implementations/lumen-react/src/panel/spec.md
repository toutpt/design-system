# Panel

Panels group related content into a titled container with a visually distinct
heading band separated from the body by a border. A panel is not interactive
unless its contents provide a specific action.

Inspiration: Bootstrap-style panel with heading (`.panel`, `.panel-heading`,
`.panel-title`, `.panel-body`).

## YAML keys

- `panel`
- `panel-heading`
- `panel-title`
- `panel-body`

## Anatomy and behavior

- Use a semantic `<section>` with an `aria-labelledby` pointing to the title
  element when `title` is provided, so the panel forms a named region. The
  React implementation accepts `heading`, `title`, and `children` props.
- The heading band contains either plain text (`heading` prop) or a heading
  element (`title` prop rendered as `<h3>`). Any heading level placed in the
  heading band has its font size normalized to `title-md` by the heading
  band's own typography.
- Links placed inside the heading/title inherit the `primary` link color.
- Use `surface-container`, `on-surface`, `body-md`, `rounded.lg`, and
  `spacing.lg` padding for the body; the heading band uses `spacing.md` vertical
  padding and `title-md` typography.
- Resting panels use a 1px `outline` border and no shadow. A border (divider)
  separates the heading band from the body.
- Preserve focus rings of child controls; do not clip focus with overflow.

## Evidence

Capture the panel with and without title in all four kits as
`screenshots/components/panel/{theme}-showcase.png`.
