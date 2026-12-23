# Implementations

Platform libraries that **consume** the spec.

| Directory                    | Package               | Target                                      |
| ---------------------------- | --------------------- | ------------------------------------------- |
| [lumen-react/](lumen-react/) | `@toutpt/lumen-react` | React components and styled native elements |

Rules:

1. Tokens in, hex out of components.
2. Do not copy specs into the library README as a second source of truth; the per-component spec lives next to each component (`src/<component>/spec.md`), cross-cutting contracts live in [`specs/`](../specs/).
