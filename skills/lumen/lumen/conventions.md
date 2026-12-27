Repository conventions for working on this design system. Self-contained
summary; maintain with an LLM from the root `AGENTS.md`.

Components are not customizable: consumers must never be able to pass a
`className` or `style` attribute to any component. Native-element wrappers
omit them at the TypeScript level with
`Omit<ComponentPropsWithoutRef<"...">, "className" | "style">`; composite
components declare `className?: never; style?: never;` in their props
interface. Internal composition goes through wrapper elements, never
through a public `className` prop.

Do not invent a parallel token set. Never put hex colors, font sizes, or
radii in component implementations; consume semantic tokens only (see
`theming.md` in this folder). Theme CSS is generated from the DTCG JSON
files in `tokens/` at build time by `@toutpt/lumen-web-themes`; generated
CSS is not committed.

Every component in `lumen-react` has a colocated spec at
`implementations/lumen-react/src/<component>/spec.md`; read it before
changing the component. Cross-cutting rules live in the `specs/` folder:
theming contract, accessibility (see `accessibility.md` here), layout,
typography, components.

Accessibility is non-negotiable: see `accessibility.md` in this folder.
Visible focus is required, minimum target size is 44×44 CSS px (32px on
web fine pointers), never disable zoom on web, prefer platform semantics
over fake widgets.

Environment: install the env with `asdf install`, then `pnpm install` and
`pnpm build`.

Releases: for every change to a publishable package that should be
released, run `pnpm changeset`, select the affected package(s), the semver
bump, and a concise summary, and commit the generated `.changeset/*.md`
file with the implementation. Do not rely on Conventional Commit messages
or changed paths to infer release intent, and never edit package versions
or changelogs manually.

GitHub Actions: pin every action `uses:` reference to a full 40-character
commit SHA with an inline comment naming the upstream version or tag.

Package layout: implementations live under `implementations/`, one folder
per package (`lumen-react`, `lumen-css-modules`, `lumen-layout`,
`lumen-table`, `lumen-web-themes`); shared packages are `icons/` and
`tools/lumen-cli/`. `icons/` also ships a `/react` subpath export
(`@toutpt/lumen-icons/react`) with every SVG as a typed React component;
the component sources in `icons/src/react/` are generated from the SVG
files by `icons/scripts/generate-react.mjs` (part of the package build) —
add new SVGs and rebuild, never edit the generated files by hand.

## Binary artifacts

Do not commit binaries. Keep screenshots, visual diffs and editable design files local. Commit the source, generation scripts and review notes. Before staging, check the diff for binary files.

For Lumen, download the previous release asset to `implementations/openpencil/Lumen.fig` before incremental edits. Validate the updated library, identify the latest release with `gh release view`, then run `gh release upload <tag> implementations/openpencil/Lumen.fig`. Verify the asset checksum and record the download link in the pilot README. Confirm replacement before overwriting an existing asset.
