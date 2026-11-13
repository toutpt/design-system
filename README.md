# Design system specification

Platform-agnostic specifications for an **OEM-themable** design system. Implementations (web, native Windows, native Android, and later platforms) consume these specs; they do not invent color, type, space, or component anatomy.

Accessibility is a release requirement, not a theme option.

## What this repository is

| Layer | Role |
| --- | --- |
| [`DESIGN.md`](DESIGN.md) | Canonical [DESIGN.md](https://github.com/google-labs-code/design.md) kit. Agents and linters read this first. Tokens are normative. |
| [`themes/`](themes/) | Alternate kits used to **prove theming**. If a UI only looks correct on the reference theme, the implementation is not OEM-ready. |
| [`specs/`](specs/) | Contracts that DESIGN.md cannot fully express: theming, accessibility, layout, component behavior, platform mapping. |
| [`implementations/`](implementations/) | Future code libraries. Empty until a platform is built against this spec. |

DESIGN.md is a portable snapshot for agents (YAML tokens + rationale). It is **not** the full production contract. Deeper rules live in `specs/` and must not contradict the tokens in `DESIGN.md`.

Official format: [What is DESIGN.md](https://designmd.ai/what-is-design-md) · [Google spec](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md) (currently `alpha`).

## How to use it

1. Implementers map **semantic tokens** (for example `colors.primary`, `colors.on-surface`) to platform primitives. Never hard-code hex values in components.
2. Swap the active kit (`DESIGN.md` or a file under `themes/`) and re-run visual and accessibility checks.
3. Agents should read [`AGENTS.md`](AGENTS.md), then `DESIGN.md`, then the relevant files in `specs/`.

```bash
npm install
npm run lint
```

On Windows, scripts use the `designmd` CLI alias so the `.md` package name does not collide with Markdown file associations.

## Themes

| Kit | Purpose |
| --- | --- |
| Reference (root `DESIGN.md`) | Default light OEM shell. Baseline for lint, contrast, and screenshots. |
| [`themes/dark`](themes/dark/DESIGN.md) | Inverse surfaces. Catches hardcoded light colors. |
| [`themes/high-contrast`](themes/high-contrast/DESIGN.md) | Maximum contrast and stronger focus. Catches insufficient contrast and missing focus rings. |
| [`themes/oem-warm`](themes/oem-warm/DESIGN.md) | Different brand hue and corner radius. Catches hardcoded brand color and shape. |

Every theme **must** implement the token names in [`specs/01-theming-contract.md`](specs/01-theming-contract.md). Values may change; names and roles may not.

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

## Quality gates

An implementation is not done until it:

1. Renders correctly on **all** validation themes without component code changes (tokens only).
2. Meets [accessibility](specs/02-accessibility.md) (WCAG 2.2 Level AA on reference and dark; the high-contrast kit is the AAA / forced-colors stress test).
3. Matches component anatomy and states in `specs/07-components.md`.
4. Has screenshots for the screens it ships, stored as documented in `screenshots/README.md`.

## Packages

| Package | Location | Description |
| --- | --- | --- |
| [`@toutpt/lumen-web-themes`](implementations/web-themes) | `implementations/web-themes` | Theme kits (reference, dark, high-contrast, oem-warm) shipped as `--lumen-*` CSS custom properties. |
| [`@toutpt/lumen-baseui-css`](implementations/web-baseui-css) | `implementations/web-baseui-css` | Base UI style maps wiring components to the semantic tokens. |
| [`@toutpt/lumen-css-modules`](implementations/web-css-modules) | `implementations/web-css-modules` | CSS-modules-only layout utility classes, all resolved from the `--lumen-*` theme tokens. |
| [`@toutpt/lumen-layout`](implementations/web-layout) | `implementations/web-layout` | React `AppShell` full-page layout components built on semantic tokens. |
| [`@toutpt/lumen-react`](implementations/web-react) | `implementations/web-react` | React components for the design system (`Banner`, `AccordionPanel`, `TreeItem`, `ChevronIcon`, `Checkbox`, `TextInput`, `Select`, `Pagination`). |
| [`@toutpt/lumen-table`](implementations/web-table) | `implementations/web-table` | TanStack Table based `LumenTable` data table with sorting, filtering, row selection and pagination, built on semantic tokens. |
| [`@toutpt/lumen-icons`](icons/) | `icons/` | Shared monoline SVG icon set, one `currentColor` file per semantic name. |
| [`@toutpt/lumen-cli`](tools/lumen-cli) | `tools/lumen-cli` | AI-native `lumen` command serving each package's knowledge base. |
| [`@toutpt/web`](implementations/web) | `implementations/web` | Private Storybook application used to develop and document the web implementation. Not published. |

## Package releases

The publishable packages are `@toutpt/lumen-web-themes`, `@toutpt/lumen-baseui-css`, `@toutpt/lumen-css-modules`, `@toutpt/lumen-layout`, `@toutpt/lumen-react`, `@toutpt/lumen-table`, `@toutpt/lumen-icons`, and `@toutpt/lumen-cli` (the AI-native `lumen` command that serves each package's `lumen.knowledge.json` knowledge base); `@toutpt/web` is a private application and is not published.

For each package change that should be released, run `pnpm changeset` and select the affected package or packages, the semver bump (`patch`, `minor`, or `major`), and a summary. Commit the generated `.changeset/*.md` file with the change. Package selection and bump intent are explicit in that file; commit messages and changed paths do not determine releases.

On each push to `main`, Changesets opens or updates a version PR with package version bumps and `CHANGELOG.md` entries. Merging that PR publishes the bumped packages to the GitHub npm registry (`https://npm.pkg.github.com`) using the workflow's `GITHUB_TOKEN`, and creates GitHub releases. The CSS package is built before publishing.

The repository must allow GitHub Actions to create pull requests in its Actions settings.

Consumers must configure the `@toutpt` scope to use `https://npm.pkg.github.com` and authenticate with GitHub Packages to install packages.
