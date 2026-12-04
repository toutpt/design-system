---
"@toutpt/lumen-react": patch
---

Fix nested accordions being forced open: the expanded-panel rule in `Accordion` used a descendant combinator (`.Item[data-open="true"] .Panel`), so an open outer item also matched the panels of any `Accordion` nested inside it, keeping them visible regardless of their own state. The selector is now a direct-child combinator (`.Item[data-open="true"] > .Panel`), which matches the rendered DOM where the panel is a direct child of its item.
