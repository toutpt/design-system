Props of the `Accordion` component (`@toutpt/lumen-react`). Self-contained file; regenerate/maintain with an LLM from `implementations/lumen-react/src/accordion/Accordion.tsx`.

This component is **not customizable**: `className` and `style` are typed `never` and must not be passed. Styling comes only from semantic theme tokens (see `theming.md` in this folder).

Excluded (typed `never`): `className`, `style`.

# type

- Type: `AccordionType` (optional)
- Expansion mode. `"single"` (default) allows only one open section at a time; `"multiple"` lets every section be open at once.

# value

- Type: `AccordionValue` (optional)
- Controlled open section value: a single value in `"single"` mode, a list of values in `"multiple"` mode. `null` (or omitted) means every section is collapsed.

# defaultValue

- Type: `AccordionValue` (optional)
- Uncontrolled initial open section value. Defaults to `null` (all collapsed).

# onValueChange

- Type: `(value: AccordionValue) => void` (optional)
- Called with the newly open section value after a toggle: a single value (or `null`) in `"single"` mode, a list of values in `"multiple"` mode.

# headingLevel

- Type: `AccordionHeadingLevel` (optional)
- Heading level (`h1`–`h6`) rendered around each section header so the accordion fits the document outline. Defaults to `3`.

# variant

- Type: `AccordionVariant` (optional)
- Layout variant. `"default"` (default) sizes sections by their content. `"contained"` is for accordions inside a bounded container (fixed height or a flex-limited parent): the root fills that container and never scrolls itself, every section header stays visible without scrolling, collapsed sections keep their natural header height, open sections share the leftover vertical space equally, and only the open panels' content region (`role="region"`) scrolls. With an unbounded (auto-height) parent the variant degrades gracefully to the default layout. Orthogonal to `type`: both expansion modes work with it.

# children

- Type: `ReactNode` (optional)
- The `AccordionItem` sections of this accordion.

**AccordionItemProps**

Excluded (typed `never`): `className`, `style`.

# value

- Type: `string` (required)
- Unique value identifying this section. Passed back through `onValueChange` when the section opens.

# header

- Type: `ReactNode` (required)
- Visible label rendered inside the header button. Required for accessibility.

# children

- Type: `ReactNode` (optional)
- Panel content, shown while the section is expanded.

# disabled

- Type: `boolean` (optional)
- Disabled section: cannot be toggled, skipped by arrow-key navigation, and styled with the disabled tokens.

**Types**

- `AccordionHeadingLevel` = `1 | 2 | 3 | 4 | 5 | 6`
- `AccordionType` = `"single" | "multiple"`
- `AccordionValue` = `string | string[] | null`
- `AccordionVariant` = `"default" | "contained"`
