# Implementations

Platform libraries that **consume** the spec. This folder stays empty of product code until a stack is chosen.

| Directory | Target |
| --- | --- |
| [web/](web/) | CSS/TS (or other) web library |
| [windows/](windows/) | Native Windows (WinUI) |
| [android/](android/) | Native Android (Compose/XML) |

Rules:

1. Tokens in, hex out of components.
2. Theme switcher must load all kits under `themes/` plus root `DESIGN.md`.
3. Do not copy specs into the library README as a second source of truth; link here.
