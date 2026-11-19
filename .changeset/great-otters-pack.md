---
"@toutpt/lumen-web-themes": patch
---

Fix published tarball missing the generated theme CSS: `themes.css` and `themes/*.css` were declared in `exports` but excluded from the package because they are gitignored build output and the package had no `files` whitelist. Add the whitelist and a `test:pack` check (wired into CI) that fails if any `exports` target is missing from the tarball.
