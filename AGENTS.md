# Agent instructions

This repository specifies a design system. It does not yet contain product UI.

## Environment

Use `asdf install` to install env then `pnpm install` and `pnpm build`.

- Do not assume `git` or `npm` exist on the agent shell `PATH`. Many Windows agent shells do not inherit the app’s Git/Node. Locate the binaries first; if they are missing, skip CLI git/npm and tell the user what to run in the app instead of failing as if the repo were broken.
- Prefer the `designmd` CLI alias on Windows (`npx -p @google/design.md designmd …`) when Node is available. The `@google/design.md` bin name collides with Markdown file associations.
- Paths in this repo are Windows-capable; use the workspace root as given. Do not “fix” path separators unless a tool requires it.

## GitHub Actions

- Pin every GitHub Action `uses:` reference to a full 40-character commit SHA; do not use version tags alone. Add an inline comment with the upstream version or tag for maintainability.

## Read order

1. This file.
2. Root [`DESIGN.md`](DESIGN.md) — YAML tokens are normative; prose is rationale.
3. [`specs/01-theming-contract.md`](specs/01-theming-contract.md) — OEM theming rules.
4. [`specs/02-accessibility.md`](specs/02-accessibility.md) — non-negotiable a11y.
5. Specs for the work at hand (`03-layout`, `04-typography`, `07-components`, platform notes).
6. Screenshots cited by those specs, when present.

Do not invent a parallel token set. Do not put hex colors, font sizes, or radii in component implementations.

## DESIGN.md usage

- The format is [DESIGN.md](https://github.com/google-labs-code/design.md) (`version: alpha`). Canonical section order: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Components, Do's and Don'ts.
- Token references use `{path.to.token}` (for example `{colors.primary}`).
- Component variants are sibling keys with state suffixes: `hover`, `active`, `pressed`, `disabled`, `focus`, `selected`, `checked`.
- Root `DESIGN.md` is the **reference theme**. Alternate kits live under `themes/<name>/DESIGN.md`. The official format has no `themes` YAML group; theming is multiple files with the **same token names**.
- After editing any `DESIGN.md`, run `npm run lint`. Contrast warnings on `disabled` pairs are expected; do not “fix” disabled text by making it high-contrast against the disabled fill if that hides the disabled state. Do not ship new `broken-ref` errors.

## Theming

Components consume **semantic** tokens only (`primary`, `on-primary`, `surface`, `on-surface`, `error`, …). A theme is valid if it supplies every required name in the theming contract. Implementations must apply a theme as a single token table (CSS variables, WinUI `ResourceDictionary`, Android `MaterialTheme`, and so on).

When asked to “check theming”, switch kits and confirm layout, type, and components still resolve. If a screen looks broken on `oem-warm` or `high-contrast`, treat that as a spec or implementation defect.

## Accessibility

Follow `specs/02-accessibility.md`. Do not use color as the only state cue. Visible focus is required. Minimum target size is 44×44 CSS px (or platform equivalent). Do not disable zoom on web. Prefer platform semantics (roles, names, states) over fake widgets.

## Screenshots

Place evidence under `screenshots/` using the naming in `screenshots/README.md`. Cite relative paths from specs. Do not embed large binaries in `DESIGN.md`.

## Implementations

Code belongs under `implementations/<platform>/` when a platform is started. Specs stay platform-neutral except files in `specs/platforms/`.

## Package releases

For every change to a publishable package that should be released, run `pnpm changeset`. Select the affected package or packages, the intended semver bump, and a concise summary; commit the generated `.changeset/*.md` file with the implementation. Do not rely on Conventional Commit messages or changed paths to infer release intent, and do not manually edit package versions or changelogs. Changesets opens or updates the version PR on `main`; merging it publishes the bumped packages to GitHub Packages and creates GitHub releases. `@toutpt/web` is private and is not published.
