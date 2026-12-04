---
"@toutpt/lumen-react": minor
"@toutpt/lumen-web-themes": minor
---

Add `primary-destructive` and `secondary-destructive` variants to `Button`. `primary-destructive` is a filled `error` button (`on-error` label) for a deletion that is the main action of a region; `secondary-destructive` uses the container surface with an `error` outline and label for a deletion that is one possible action among others. The primary variant is still never recolored to indicate a destructive action. New `error-hover` and `error-pressed` color tokens were added to all four theme files (emitted on web as `--lumen-color-error-hover` / `--lumen-color-error-pressed`) and to the required color keys of the theming contract. Button spec, Storybook stories, and lumen skill docs updated in the same change.
