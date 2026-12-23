# Icon Design Specification

This specification defines the shared visual, technical, and naming rules for
core icons in this repository. For third-party identities, see
[Brand marks](#8-brand-marks). Prefer clear, durable interface conventions over short-lived
visual trends; the result should feel current for modern applications in 2026
and remain coherent as the set grows.

## 1. Purpose and visual language

- Design a compact, instantly recognizable icon set for application UI:
  navigation, actions, status, and common objects.
- Use a restrained, geometric **monoline outline** style. Favor simple forms
  and clear negative space over ornament, gradients, shadows, or illustration.
- Keep each icon monochromatic and themeable. Use the consumer's current text
  color rather than embedding a palette.
- Draw for recognition at small UI sizes first. Remove details that do not
  survive at 16 px.
- Use familiar, broadly understood metaphors. Do not rely on color alone to
  convey meaning or status.
- Keep related concepts visually related, but make distinct actions
  distinguishable at a glance.

## 2. Canvas, geometry, and strokes

- Author each icon on a `24 × 24` unit canvas with `viewBox="0 0 24 24"`.
- Keep path centerlines within the `2..22` range on both axes. With a 2-unit
  stroke, visible artwork stays within `1..23`, leaving a one-unit outer
  breathing margin.
- Use a nominal `2`-unit stroke, centered on its path, with
  `stroke-linecap="round"` and `stroke-linejoin="round"`.
- Prefer simple, balanced geometry. Align straight edges and repeated features
  consistently; use optical adjustments where mathematical alignment looks
  unbalanced.
- Preserve open counters and at least `2` units of clear space between
  unrelated details at source size. Simplify instead of squeezing in details.
- Use a consistent visual weight within an icon and across related icons.
- Avoid unnecessary point precision and excess path nodes. Use the fewest
  paths needed for a clean, editable result.

## 3. Standard sizes

The SVG source remains on the 24-unit viewBox; consumers scale it to these
standard CSS-pixel or raster-output sizes:

| Size       | Intended use                                           |
| ---------- | ------------------------------------------------------ |
| 16 × 16 px | Dense controls, compact lists, inline metadata         |
| 20 × 20 px | Compact controls and navigation                        |
| 24 × 24 px | Default application UI size                            |
| 32 × 32 px | Prominent controls and roomy layouts                   |
| 48 × 48 px | Large touch targets, empty states, or feature callouts |

- Keep the same source artwork scalable across all sizes; do not encode the
  output size in the filename or make size-specific copies by default.
- Check legibility at 16, 20, and 24 px. If a form cannot remain clear at 16 px,
  simplify it; do not silently introduce a differently styled small variant.
- The icon's displayed size is not its interactive hit area. Application
  controls must provide their own accessible name and appropriately sized
  target.

## 4. SVG file requirements

- Store one standalone source file per icon at `icons/<semantic-name>.svg`.
- The root element must declare `xmlns`, `width="24"`, `height="24"`,
  `viewBox="0 0 24 24"`, and `fill="none"`.
- Set root defaults of `stroke="currentColor"`, `stroke-width="2"`,
  `stroke-linecap="round"`, and `stroke-linejoin="round"` for outline artwork.
  Override these only when a specific solid shape requires it.
- Use `fill="currentColor"` only for a purposeful solid shape that is part of
  the icon's meaning; otherwise keep the root `fill="none"`.
- Use only inline SVG geometry and presentation attributes. Do not include
  raster images, embedded stylesheets, scripts, external references, filters,
  masks, gradients, or editor metadata.
- Do not add a `<title>` by default: accessible naming belongs to the consuming
  UI, which knows whether an icon is decorative or functional.
- Keep SVG markup readable and valid XML. Remove empty groups and unused
  attributes.

## 5. Semantic naming

Use lowercase kebab-case. Prefer a single word that describes the icon's
primary meaning:

```text
<action-or-subject>.svg
```

- Name what the icon **means**, not how it looks, where it appears, or which
  team requested it.
- For action icons, name the action directly: `delete.svg`, `send.svg`,
  `download.svg`. Do not add the acted-on object when the action alone
  expresses the icon's meaning.
- For object icons, use the subject: `mail.svg`, `calendar.svg`, `user.svg`.
- Add a qualifier only when it is needed to distinguish the meaning, such as
  `arrow-left.svg` versus `arrow-right.svg`.
- Use a singular noun for a single object (`user`, not `users`) unless the
  meaning is inherently plural (`people`).
- Choose one canonical, widely understood term for each concept. Use `mail`
  for email-related objects, not a competing synonym such as `email`.
- Use established action words consistently, such as `add`, `remove`,
  `edit`, `delete`, `send`, `download`, and `upload`. Distinguish similar
  meanings rather than treating them as synonyms (for example, `remove`
  versus `delete`).
- For a toggle, name an action icon with the action (`favorite.svg`) and a
  distinct state icon with the state (`favorited.svg`). Avoid gerunds such as
  `favoriting.svg`, which suggest an action in progress rather than a command
  or resulting state.
- Do not add presentation terms such as `blue`, `outlined`, `small`, `new`,
  or `v2`.
- Search the existing icon names before adding one. Extend an existing icon
  when it already represents the requested meaning; create a new filename
  only for a genuinely distinct concept.

## 6. Accessibility and use

- Treat an icon as decorative when adjacent text already communicates the
  same meaning. The consuming UI should hide it from assistive technology
  (for example, `aria-hidden="true"` on an inline SVG).
- For an icon-only control, provide an accessible name on the control itself;
  do not rely on the SVG filename, shape, or tooltip as the only name.
- Ensure icons remain distinguishable in high-contrast and monochrome
  contexts. Do not encode state using hue alone.
- Do not place interaction, accessibility labels, or app-specific behavior in
  the reusable icon asset.

## 7. Creation and review checklist

Before adding an icon:

1. Search `icons/` for an existing icon with the same meaning and review its
   naming and visual style.
2. Resolve the requested phrase to one clear semantic subject and action or
   qualifier.
3. Draw on the 24-unit grid using the prescribed stroke and visual language.
4. Inspect the result at 16, 20, 24, 32, and 48 px; simplify if small sizes
   become unclear.
5. Check bounds, negative space, line consistency, themeable color, and SVG
   safety against this specification.
6. Use the canonical semantic filename and update any relevant icon index or
   usage documentation if the repository has one.

When uncertain about the requested meaning, ask for clarification rather than
adding an ambiguous or duplicate icon.

## 8. Brand marks

Third-party marks identify a provider or product, not an action. Follow the
[rights review](../icons/brands/README.md). Only a reviewed, approved mark
with explicit package redistribution rights may have a source file at
`icons/brands/<slug>.svg`. Shared identities reuse that file and its exact
React export. Do not include marks in the core barrel.

- Preserve the authorized viewBox, aspect ratio, clear space, stroke geometry,
  fills and colors. Core 24-unit, 2-unit stroke and monochrome rules do not
  apply. Use `currentColor` only with monochrome permission; fixed colors
  require official-color permission and verification against the approved
  artwork. Do not crop or redraw a mark to fit the core set.
- Supply a standalone `svg` with namespace, numeric dimensions, viewBox and
  explicit fill (on the root or each child). The generator accepts only
  self-closing `path`, `rect`, `circle`, `ellipse`, `line`, `polygon` and
  `polyline` children with double-quoted geometry and supported presentation
  attributes. Do not silently flatten groups, drop transforms, substitute
  paints or omit required details. Defer unsupported artwork.
- Check permitted sizes, backgrounds, minimum spacing and attribution before
  release. Keep decorative marks hidden and controls named. Where the terms
  or 3:1 meaningful-icon contrast cannot be met, use a generic `AiIcon` and
  the visible product name instead.
