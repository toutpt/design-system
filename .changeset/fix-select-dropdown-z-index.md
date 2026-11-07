---
"@toutpt/lumen-baseui-css": patch
"@toutpt/lumen-web-themes": patch
---

Add elevation tokens to DESIGN.md and themes.css for consistent z-index management across components. Fix Select dropdown appearing behind modal Dialog by establishing proper z-index hierarchy using semantic elevation tokens: base (0), backdrop (99), modal (100), overlay (200), highest (300), maximum (9999).
