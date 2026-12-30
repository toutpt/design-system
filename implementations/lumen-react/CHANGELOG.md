# @toutpt/lumen-react

## 2.10.0

### Minor Changes

- e126876: Dialog gains `xl`, `xxl`, `full-inline` and `full-screen` sizes and a `sizeUserControlled` prop that adds header buttons to step through the sizes. Adds the `container.modal-xl` (1024px) and `container.modal-xxl` (1280px) tokens.

### Patch Changes

- Updated dependencies [e126876]
  - @toutpt/lumen-icons@0.6.1

## 2.9.0

### Minor Changes

- d311091: feat(icon-button): add `loading` prop. While loading, a 20px spinner replaces the icon, the accessible name and full target size are kept, `aria-busy` is set, and the button cannot be activated.
- de6c13e: Add the `StatusDot` component: a small colored circle (`variant="success|alert|info|warning"`) that indicates a state such as online, alert or new.

### Patch Changes

- Updated dependencies [9bd92a8]
  - @toutpt/lumen-icons@0.6.0

## 2.8.1

### Patch Changes

- f6509f2: Prevent controls from shrinking in flex layouts

## 2.8.0

### Minor Changes

- 3f253b0: Add RangeSlider for stepped numbers and ordered options with decorated ticks. Themes can customize the slider accent.

### Patch Changes

- Updated dependencies [af4a89d]
  - @toutpt/lumen-icons@0.5.0

## 2.7.0

### Minor Changes

- 76e68cc: feat(accordion): add `variant` prop (`"default" | "contained"`, default `"default"`). The `contained` variant fills a bounded parent container, keeps every section header visible without scrolling, shares the leftover vertical space equally between open sections, and scrolls only the open panels' content region — for side panels with long grouped lists.
- 82fbc8f: feat(dialog): add `size` prop (`"sm" | "md" | "lg"`, default `"md"`) mapping to the `container.modal-*` width tokens, with the dialog capped at the viewport minus the page margin so it stays responsive on narrow screens.

### Patch Changes

- dea1448: Refine Switch with balanced thumb spacing, filled tracks, mirrored RTL movement, and reduced-motion support.
- dea1448: Refine light and dark palettes, add semantic surfaces, typography, content spacing, density and reduced-motion tokens, and distinguish field boundaries from decorative dividers.
- dea1448: Keep checkbox check marks and mixed-state dashes within the 20px input without shrinking the hit target.
- Updated dependencies [a03f265]
- Updated dependencies [7827e61]
- Updated dependencies [8c38593]
- Updated dependencies [03111a6]
  - @toutpt/lumen-icons@0.4.0

## 2.6.0

### Minor Changes

- e6c6f60: Change the default Button and IconButton variant from "primary" to "secondary". Apps that relied on the implicit primary default must now pass variant="primary" explicitly.

## 2.5.1

### Patch Changes

- c574508: fix(button): render the native `<button>` with `type="button"` by default so buttons no longer submit forms unintentionally

## 2.5.0

### Minor Changes

- f2b0b55: feat(button): add "quiet" variant (no border, default body background and text color) and deprecate "tertiary", which is automatically rendered as "quiet" on both Button and IconButton. The `tertiary` / `on-tertiary` color tokens are removed from all themes and the theming contract, along with the `bg-tertiary`, `bg-on-tertiary`, `text-tertiary`, and `text-on-tertiary` utility classes.

## 2.4.1

### Patch Changes

- 279bfa8: Fix nested accordions being forced open: the expanded-panel rule in `Accordion` used a descendant combinator (`.Item[data-open="true"] .Panel`), so an open outer item also matched the panels of any `Accordion` nested inside it, keeping them visible regardless of their own state. The selector is now a direct-child combinator (`.Item[data-open="true"] > .Panel`), which matches the rendered DOM where the panel is a direct child of its item.

## 2.4.0

### Minor Changes

- 281848c: Add `primary-destructive` and `secondary-destructive` variants to `Button`. `primary-destructive` is a filled `error` button (`on-error` label) for a deletion that is the main action of a region; `secondary-destructive` uses the container surface with an `error` outline and label for a deletion that is one possible action among others. The primary variant is still never recolored to indicate a destructive action. New `error-hover` and `error-pressed` color tokens were added to all four theme files (emitted on web as `--lumen-color-error-hover` / `--lumen-color-error-pressed`) and to the required color keys of the theming contract. Button spec, Storybook stories, and lumen skill docs updated in the same change.

## 2.3.0

### Minor Changes

- aa792e5: Make `label` optional on all form inputs (`TextInput`, `Select`, `Checkbox`, `Radio`, `Switch`, and the `RadioGroup` `legend`) and add an `aria-label` prop to each. Aria-label-only usage is valid: when no visible label is rendered, `aria-label` provides the accessible name on the underlying control (or the `<fieldset>` for `RadioGroup`).
- 2a3d59f: Add a `Popover` component: a trigger-anchored floating panel built on `@base-ui/react/popover` primitives that can contain interactive content (unlike `Tooltip`). Props: `children` (trigger), `content` (popover body), `placement` (default `"bottom"`), and `noPadding` (strips padding and border for custom composed content while keeping background, radius, shadow, and z-index). Styled with `surface-container`/`on-surface` semantic tokens, a 1px `outline-strong` border, and the `shadow.overlay` elevation token.

### Patch Changes

- 470cde8: Add a `shadow` token group (`shadow.raised` / `shadow.overlay` / `shadow.modal`, DTCG `$type: "shadow"`) to all theme files, emitted on web as `--lumen-shadow-raised` / `--lumen-shadow-overlay` / `--lumen-shadow-modal`. The group is separate from the z-index `elevation` group; dark keeps low blur and modest opacity, high-contrast ships zeroed transparent shadows. `build-themes.mjs` now fails loudly on malformed shadow composites, and the generated `themes/*.css` files are no longer tracked in git (they remain build output regenerated by `pnpm build`). `@toutpt/lumen-react` dialog and tooltip now consume `--lumen-shadow-modal` / `--lumen-shadow-overlay` for `box-shadow` instead of the unitless `--lumen-elevation-*` z-index values, which the CSS parser was dropping.

## 2.2.0

### Minor Changes

- fc067d7: Add `type="multiple"` mode to `Accordion` so every section can be open at once: `value`/`defaultValue`/`onValueChange` now accept `string | string[] | null`, with `type="single"` (default) keeping the previous single-open behavior.
- e5d8765: Add `input-lg`/`input-md` type tokens (label sizes, body weight/line-height) and use `input-lg` for TextInput field text, so single-line controls land exactly on `spacing.target` (32px fine / 44px coarse) and align with buttons.

## 2.1.1

### Patch Changes

- 46ede8d: Align the Select trigger border with TextInput: use the `outline` border token (and `disabled-on-surface` border color when disabled) instead of `outline-strong`.

## 2.1.0

### Minor Changes

- ff07a5f: Add ButtonGroup and ButtonToolbar components: segmented button groups (`role="group"` with required `aria-label`, no gap, merged borders, rounded outer corners only) whose focused buttons draw the focus ring inside the button via a negative outline offset, and toolbars (`role="toolbar"` with required `aria-label`) that space multiple groups.

### Patch Changes

- 04a74a9: Fix Panel rendering no visible title when only `title` is passed: the heading band is now rendered when either `heading` or `title` is provided, so `title` alone produces the `<h3>` and the `aria-labelledby` on the `<section>` always points to an element that exists in the DOM.

## 2.0.0

### Major Changes

- f95501d: Remove the public `./defaults` subpath export. The native-element wrappers under `src/defaults/` remain internal building blocks for the composite components (Button, IconButton, Dialog, Tooltip) but are no longer importable as `@toutpt/lumen-react/defaults`.

### Minor Changes

- 35e73b6: Add Panel component: a noninteractive container with a visually distinct heading band separated from the body by a border, with optional plain-text heading or normalized title, exported alongside Card.

## 1.1.0

### Minor Changes

- 0c836d7: Add four new core components to `@toutpt/lumen-react` — `Avatar`, `Badge`,
  `Divider`, and `EmptyState` — each with a colocated spec, and 13 new monoline
  icons to `@toutpt/lumen-icons` (`inbox`, `send`, `reply`, `reply-all`,
  `forward`, `archive`, `attachment`, `label`, `draft`, `spam`, `print`,
  `mail-open`, `arrow-left`). They power the new Vesper webmail demo story in
  the `@toutpt/web` storybook.

### Patch Changes

- Updated dependencies [0c836d7]
  - @toutpt/lumen-icons@0.3.0

## 1.0.0

### Major Changes

- 07b8a12: Make `@toutpt/lumen-react` components non-customizable: remove the `className` prop from `AccordionPanel`, `Banner`, `Checkbox`, `ChevronIcon`, `Pagination`, `Select`, `TextInput`, and `TreeItem`, and enforce the restriction at the TypeScript level (`className?: never; style?: never;` on composite props, `Omit<…, "className" | "style">` on native-element wrappers). Styling is now exclusively through the design-system theme tokens.

### Minor Changes

- 6663903: Replace `@floating-ui/react` with `@base-ui/react` as the underlying implementation of the default `Popover` and `Tooltip` components. The public props are unchanged: `placement` still accepts values like `"top"` or `"bottom-start"`, and `Popover` keeps its controlled/uncontrolled `open` API. Hover/focus delays (200 ms open, 100 ms close) and Escape dismissal behave as before.
- b0b31fe: Add `AccordionPanel` (IDE side-panel accordion section with chevron header, badge, and actions slot) and `TreeItem` (tree row with chevron disclosure, depth indentation, and selected state) to `@toutpt/lumen-react`, plus a `ChevronIcon` wrapper; showcased in the `AppShell` story side panel. Add `chevron-right.svg` and `chevron-down.svg` disclosure assets to `@toutpt/lumen-icons`.
- 980b204: Add a `defaults` namespace of styled-by-default components wrapping native HTML elements: `Button`, `Checkbox`, `Input`, `Select`, `Option`, `Ul`, `Li`, `Dialog`, `Form`, `Popover`, `Tooltip`, and `Hr`. Their props omit `className` and `style`, so styling is fixed to the design tokens. `Popover` and `Tooltip` are built on `@floating-ui/react` (new dependency). Each component ships with a Storybook story under `Defaults/*`.
- 757fe73: Add Checkbox, TextInput, Select, and Pagination components to @toutpt/lumen-react, implemented per specs/components/{checkbox,text-input,select,pagination}.md with semantic --lumen-* tokens only.
- 7a362b8: Restructure the package: folder renamed from `implementations/web-react` to `implementations/lumen-react` (matching the package subname), root export now exposes only core components with styled native elements under the `./defaults` subpath export, per-component specs colocated at `src/<component>/spec.md`, and the `@toutpt/lumen-css-modules` dependency inlined away.
- a15ec80: Add a `form` pattern to the knowledge base (`lumen pattern form`): react-hook-form is the required way to manage form state and validation in React apps, composed with Base UI `Form`/`Field` primitives and Lumen style maps. The pattern documents the standard field gap (`spacing.lg` via `FormStyle.Form`), token-based group spacing, the one-primary-submit-plus-cancel action footer, `register`/`Controller` usage, and `Field.Error` error rendering, with basic examples. The Base UI `form` component doc now cross-references the pattern.

### Patch Changes

- 0d4865d: Add composed `borders.*` tokens (DTCG `border` type: color + width + style) to
  every theme token file and generate `--lumen-border-*` CSS variables from
  them (`outline`, `outline-strong`, `error`, `focus-ring`, `none`). The
  variables keep live `var(--*)` references to the color and width tokens, so
  theme switching and high-contrast widths still cascade. Components and
  utilities now use one `--lumen-border-*` variable instead of composing width,
  style, and color at each call site. The flat `outlineWidth` / `focusRingWidth`
  tokens remain and are what the composed tokens reference.
- Updated dependencies [b0b31fe]
  - @toutpt/lumen-icons@0.2.0

## 0.1.2

### Patch Changes

- 2778cac: Phase 2 of the knowledge base: add `lumen doctor` to validate all discovered `lumen.knowledge.json` manifests (schema shape, package-name match, duplicate entities, missing docs). Ship generated knowledge for `@toutpt/lumen-baseui-css` (39 style maps, generated from the `src/index.ts` barrel via `generate:knowledge`), `@toutpt/lumen-css-modules` (18 utility entities), and a Banner entry for `@toutpt/lumen-react`. Each package now packs `lumen.knowledge.json` and its `lumen/` docs, and CI runs `lumen doctor`.

## 0.1.1

### Patch Changes

- 8f799df: Ship the compiled `lib/` directory in the published tarball. The release script only built `@toutpt/lumen-baseui-css` before `changeset publish`, so `@toutpt/lumen-react@0.1.0` was packed without its build output and contained only `package.json`. The release script now builds every workspace package before publishing, and a `test:pack` check asserts the tarball contains the compiled entry points.

## 0.1.0

### Minor Changes

- de1d6d8: Create `@toutpt/lumen-react`, a React component package for the lumen design system, initialized with a `Banner` component implementing `specs/components/banner.md` (info/success/warning/error variants, status/alert live-region roles, optional named dismiss control).
