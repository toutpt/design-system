# Agent instructions

This repository specifies a design system. It does not yet contain product UI.

## Environment

Use `asdf install` to install env then `pnpm install` and `pnpm build`.

- Do not assume `git` or `npm` exist on the agent shell `PATH`. Many Windows agent shells do not inherit the app’s Git/Node. Locate the binaries first; if they are missing, skip CLI git/npm and tell the user what to run in the app instead of failing as if the repo were broken.
- Paths in this repo are Windows-capable; use the workspace root as given. Do not “fix” path separators unless a tool requires it.

## GitHub Actions

- Pin every GitHub Action `uses:` reference to a full 40-character commit SHA; do not use version tags alone. Add an inline comment with the upstream version or tag for maintainability.

## Read order

1. This file.
2. [`specs/01-theming-contract.md`](specs/01-theming-contract.md) — OEM theming rules.
3. [`tokens/`](tokens/) — DTCG JSON theme tokens (`reference.json`, `dark.json`, …): the source of truth for themes; theme CSS is generated from these files.
4. [`specs/02-accessibility.md`](specs/02-accessibility.md) — non-negotiable a11y.
5. Specs for the work at hand (`03-layout`, `04-typography`, `07-components`, platform notes).
6. The spec colocated with the component being changed: `implementations/lumen-react/src/<component>/spec.md`.
7. Screenshots cited by those specs, when present.

Do not invent a parallel token set. Do not put hex colors, font sizes, or radii in component implementations.

## Theming

Components consume **semantic** tokens only (`primary`, `on-primary`, `surface`, `on-surface`, `error`, …). A theme is valid if it supplies every required name in the theming contract. Token values live in [`tokens/`](tokens/) as DTCG JSON (e.g. `tokens/reference.json`, `tokens/dark.json`); web theme CSS is generated from those files at build time by `@toutpt/lumen-web-themes`. Implementations must apply a theme as a single token table (CSS variables, WinUI `ResourceDictionary`, Android `MaterialTheme`, and so on).

When asked to “check theming”, confirm layout, type, and components resolve against the semantic token names in the theming contract.

## Accessibility

Follow `specs/02-accessibility.md`. Do not use color as the only state cue. Visible focus is required. Minimum target size is 44×44 CSS px on touch/coarse pointers and 32×32 CSS px on desktop fine pointers (mouse/trackpad), both driven by `spacing.target` (or platform equivalent). Do not disable zoom on web. Prefer platform semantics (roles, names, states) over fake widgets.

## Screenshots

Place evidence under `screenshots/` using the naming in `screenshots/README.md`. Cite relative paths from specs.

## Binary artifacts

Do not commit binaries. Keep screenshots, visual diffs and editable design files local. Commit the source, generation scripts and review notes. Before staging, check the diff for binary files.

For Lumen, download the previous release asset to `implementations/openpencil/Lumen.fig` before incremental edits. Validate the updated library, identify the latest release with `gh release view`, then run `gh release upload <tag> implementations/openpencil/Lumen.fig`. Verify the asset checksum and record the download link in the pilot README. Confirm replacement before overwriting an existing asset.

## Implementations

Implementations live under [`implementations/`](implementations/), one folder per package, with folder names matching the package subname:

- `lumen-react/` — `@toutpt/lumen-react`, React components. Per-component specs live next to each component at `src/<component>/spec.md`.

### Non-customizable React components

Components in `lumen-react/` are **not customizable**: consumers must not be able to pass a `className` or a `style` attribute to any component. Enforce this at the TypeScript level — native-element wrappers use `Omit<ComponentPropsWithoutRef<"…">, "className" | "style">` (see `lumen-react/src/defaults/`), and composite components declare `className?: never; style?: never;` in their props interface. Internal composition styles through wrapper elements, never through a public `className` prop.

- `lumen-css-modules/` — `@toutpt/lumen-css-modules`, core utility CSS modules.
- `lumen-layout/` — `@toutpt/lumen-layout`, full-page app layout components.
- `lumen-table/` — `@toutpt/lumen-table`, TanStack Table based data-table components.
- `lumen-web-themes/` — `@toutpt/lumen-web-themes`, web themes; CSS is generated from [`tokens/`](tokens/) at build time (generated CSS is not committed).

Shared packages: [`icons/`](icons/) (`@toutpt/lumen-icons`) and [`tools/lumen-cli/`](tools/lumen-cli/) (`@toutpt/lumen-cli`). `android/`, `windows/`, and `macos-swiftui/` are platform stubs. Cross-cutting specs stay platform-neutral in `specs/` except files in `specs/platforms/`.

## LLM skill documentation

The `lumen` skill under [`skills/lumen/`](skills/lumen/) is the greppable, self-contained documentation LLMs consume (discoverable by `gh skill`). Keep it in sync in the same change whenever the system changes:

- New or removed component in `lumen-react/`: add or remove `lumen/<Component>.props.md` and `lumen/<Component>.example.md`, and update `lumen/lumen.components.md`.
- Changed component props or behavior: update that component's `.props.md` / `.example.md` from its `src/<component>/` source and `spec.md`.
- Theming contract or `tokens/` changes: update `lumen/theming.md`. Accessibility spec changes: update `lumen/accessibility.md`. Workflow or convention changes (this file): update `lumen/conventions.md`.
- Skill files stay autonomous — no links to other repo files; each file names its source of truth in its first paragraph so an LLM can regenerate it. Validate the layout with `gh skill publish --dry-run` (skill name must match its directory, `skills/lumen/`).

## Package releases

For every change to a publishable package that should be released, run `pnpm changeset`. Select the affected package or packages, the intended semver bump, and a concise summary; commit the generated `.changeset/*.md` file with the implementation. Do not rely on Conventional Commit messages or changed paths to infer release intent, and do not manually edit package versions or changelogs. Changesets opens or updates the version PR on `main`; merging it publishes the bumped packages to GitHub Packages and creates GitHub releases.
