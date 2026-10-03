# Screenshots

Visual evidence for specs and theme validation. `DESIGN.md` stays text; images live here.

## Layout

```
screenshots/
  README.md                 this file
  layout/                   grid, margins, compact/medium/expanded
  typography/               type ramps
  components/<name>/        per-component states
  themes/<theme-id>/        full-screen or gallery per kit
  platforms/<platform>/     native chrome differences
```

## Naming

`{theme}-{viewport}-{state}.png`  
Theme ids: `reference`, `dark`, `high-contrast`, `oem-warm`.  
Viewport: `compact`, `medium`, `expanded`, or platform (`win11`, `android-phone`).  
State: `rest`, `hover`, `focus`, `pressed`, `disabled`, `error`, `selected`.

Examples:

- `components/button-primary/reference-expanded-rest.png`
- `themes/oem-warm/android-phone-settings.png`

Prefer PNG. SVG is allowed for diagrams (grids, token maps) that are not device captures.

## What to capture

For every shipped component: rest, focus, disabled, and error/selected if they exist, on **reference** and **oem-warm** at minimum; dark and high-contrast for the same frame when color or shape differs.

Include the focus ring in focus shots. Do not crop it off.

## Placeholders

Until a real implementation exists, diagrams in this folder may be SVG. Replace them with device captures when `implementations/` lands.

## Rights

Do not commit screenshots that contain personal data, OEM-confidential branding not owned by this repo, or copyrighted mock content.
