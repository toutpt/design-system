---
name: lumen
description: Load when building, modifying, or consuming lumen design-system components, themes, or tokens. Teaches how to grep the self-contained reference docs in lumen/ (component list, per-component props, examples, theming, accessibility, conventions).
---

# Lumen design system

All reference documentation lives in the `lumen/` folder next to this
SKILL.md (this directory is the skill root, discoverable by `gh skill` via
`skills/lumen/SKILL.md`). Every file there is self-contained (no links to
follow) and is generated and maintained by an LLM. Use grep to pull
exactly the level of detail you need — run these from the skill root:

```bash
ls lumen | grep '\.components\.md$'    # list of all components
more lumen/Button.props.md | grep '#'   # props of a component (one # heading per prop)
more lumen/Button.example.md            # minimal usage example of a component
```

File map of `lumen/`:

- `lumen.components.md` — index of every component in `@toutpt/lumen-react`.
- `<Component>.props.md` — props API of one component; `grep '#'` lists every prop.
- `<Component>.example.md` — copy-pasteable usage example of one component.
- `theming.md` — OEM theming contract: semantic tokens only, required token
  keys, what an OEM may change, how themes are applied.
- `accessibility.md` — non-negotiable a11y rules: contrast, focus ring,
  44×44 target size, keyboard, semantics, motion, zoom.
- `conventions.md` — repo conventions: components are not customizable (no
  className/style), token-only styling, changesets for releases, specs.

Hard rules to respect in any change: components consume semantic theme
tokens only (never hex colors, font sizes, or radii in component code);
color is never the only state cue; visible keyboard focus is required;
minimum target size is 44×44 CSS px (32px on web fine pointers); web must
not disable zoom; prefer platform semantics over fake widgets.
