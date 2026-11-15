# Design system specification

Platform-agnostic specifications for an **OEM-themable** design system, plus the React implementation that consumes them. Implementations do not invent color, type, space, or component anatomy.

Accessibility is a release requirement, not a theme option.

## What this repository is

| Layer | Role |
| --- | --- |
| [`specs/`](specs/) | Contracts: theming, accessibility, layout, component behavior, platform mapping. Per-component specs live next to each component in the React package. |
| [`tokens/`](tokens/) | DTCG JSON theme tokens (e.g. `tokens/reference.json`, `tokens/dark.json`) — the source of truth for all themes. Theme CSS is generated from these files at build time. |
| [`implementations/`](implementations/) | Platform packages that consume the specs and tokens — `lumen-react`, `lumen-css-modules`, `lumen-layout`, `lumen-table`, `lumen-web-themes` — plus `android/`, `windows/`, `macos-swiftui/` stubs. Folder names match package subnames. |
| [`icons/`](icons/) | `@toutpt/lumen-icons` — shared monoline SVG icon set, one `currentColor` file per semantic name. |
| [`tools/lumen-cli/`](tools/lumen-cli/) | `@toutpt/lumen-cli` — AI-native `lumen` command serving each package's knowledge base. |

## How to use it

1. Implementers map **semantic tokens** to platform primitives. Never hard-code hex values in components.
2. Agents should read [`AGENTS.md`](AGENTS.md), then the relevant files in `specs/`, then the spec colocated with the component being changed.

```bash
pnpm install
pnpm build
```

## Spec index

- [Principles](specs/00-principles.md)
- [Theming contract (OEM)](specs/01-theming-contract.md)
- [Accessibility](specs/02-accessibility.md)
- [Layout](specs/03-layout.md)
- [Typography](specs/04-typography.md)
- [Color](specs/05-color.md)
- [Elevation](specs/06-elevation.md)
- [Components](specs/07-components.md)
- [Iconography](specs/08-iconography.md)
- Platforms: [Web](specs/platforms/web.md) · [Windows](specs/platforms/windows.md) · [Android](specs/platforms/android.md)

## Packages

| Package | Location | Description |
| --- | --- | --- |
| [`@toutpt/lumen-react`](implementations/lumen-react) | `implementations/lumen-react` | React components for the design system (`Banner`, `AccordionPanel`, `TreeItem`, `ChevronIcon`, `Checkbox`, `TextInput`, `Select`, `Pagination`) plus styled native elements under the `./defaults` subpath export. |
| [`@toutpt/lumen-css-modules`](implementations/lumen-css-modules) | `implementations/lumen-css-modules` | Core utility CSS modules for the design system, exposed as a JavaScript package. |
| [`@toutpt/lumen-layout`](implementations/lumen-layout) | `implementations/lumen-layout` | Full-page app layout components for the design system. |
| [`@toutpt/lumen-table`](implementations/lumen-table) | `implementations/lumen-table` | TanStack Table based data-table components for the design system. |
| [`@toutpt/lumen-web-themes`](implementations/lumen-web-themes) | `implementations/lumen-web-themes` | Web themes with bundled font faces. Theme CSS is generated from [`tokens/*.json`](tokens/) at build time; generated CSS is no longer committed. |
| [`@toutpt/lumen-icons`](icons/) | `icons/` | Shared monoline SVG icon set, one `currentColor` file per semantic name. |
| [`@toutpt/lumen-cli`](tools/lumen-cli) | `tools/lumen-cli` | AI-native `lumen` command serving each package's knowledge base. |

## Package releases

For each package change that should be released, run `pnpm changeset` and select the affected package or packages, the semver bump (`patch`, `minor`, or `major`), and a summary. Commit the generated `.changeset/*.md` file with the change. Package selection and bump intent are explicit in that file; commit messages and changed paths do not determine releases.

On each push to `main`, Changesets opens or updates a version PR with package version bumps and `CHANGELOG.md` entries. Merging that PR publishes the bumped packages to the GitHub npm registry (`https://npm.pkg.github.com`) and creates GitHub releases.

The repository must allow GitHub Actions to create pull requests in its Actions settings.

Consumers must configure the `@toutpt` scope to use `https://npm.pkg.github.com` and authenticate with GitHub Packages to install packages.
