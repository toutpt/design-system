Lumen design-system reference docs. Every file in this folder is
self-contained: no links, nothing to fetch. Generate and maintain these
files with an LLM from the sources named in each file's first paragraph.

Three levels of information, three commands (run from the skill root, the
folder containing this README):

```bash
ls lumen | grep '\.components\.md$'   # level 0: list of all components
more lumen/Button.props.md | grep '#'  # level 1: props of Button (one # heading per prop)
more lumen/Button.example.md           # level 2: copy-pasteable example of Button
```

File naming in this folder:

- `lumen.components.md` — index of every component in `@toutpt/lumen-react`.
- `<Component>.props.md` — props of one component; each prop is a `# propName`
  heading with its type and doc comment, so `grep '#'` lists the API surface.
- `<Component>.example.md` — minimal usage example of one component.
- `theming.md` — the OEM theming contract: semantic tokens, required keys,
  what an OEM may change.
- `accessibility.md` — non-negotiable accessibility rules (contrast, focus,
  target size, keyboard, semantics).
- `conventions.md` — repository conventions for components (no
  className/style, token-only styling, changesets, specs).
