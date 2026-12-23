# Accessibility

Normative for every implementation. Themes cannot weaken these rules.

## Standards

| Surface                 | Bar                                                                                                             |
| ----------------------- | --------------------------------------------------------------------------------------------------------------- |
| Reference and dark kits | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) **Level AA**                                                          |
| High-contrast kit       | Treat as AAA-oriented / forced-colors: text ≥ 7:1 where practical; UI chrome ≥ 3:1; 2px+ borders                |
| Native Windows          | UI Automation names/roles/states; respect High Contrast themes                                                  |
| Native Android          | Content descriptions, `minTouchTargetSize`, TalkBack, switch access                                             |
| Web                     | Accessible name, role, state; keyboard; no keyboard trap; honor `prefers-reduced-motion` and `prefers-contrast` |

A contrast lint over token color pairs (fill vs `on-*` foreground) checks 4.5:1. That is necessary and **not sufficient** (icons, borders, focus, non-text contrast, motion, semantics).

## Color and contrast

- Normal text: **4.5:1** against its background. Large text (18px regular or 14px bold): **3:1**.
- UI components and graphical objects that convey state: **3:1** against adjacent colors (WCAG 1.4.11).
- **Focus ring:** 3:1 against adjacent background; 2px thickness (reference/dark) or 2px + 4px offset (high-contrast). Never `outline: none` without an equivalent.
- Color is never the only indicator (error, selected, required). Pair with text, icon, or shape.
- Disabled may drop below 4.5:1; then the control must be omitted from the tab order or announced as disabled.

## Keyboard and input

- All actions available with pointer are available with keyboard (or a documented platform equivalent: D-pad, switch).
- Visible focus at all times when navigating with keyboard.
- Tab order follows reading order. No traps.
- Touch/pointer targets: **44×44 px** minimum (`spacing.target`). **Fine-pointer exception (web):** `spacing.target` may be **32×32 px** on fine pointers (mouse/trackpad), which meets WCAG 2.2 AA 2.5.8 (24px minimum); coarse pointers keep 44×44. Spacing between adjacent targets ≥ 8px when sizes are smaller than 44px _and_ a 44px hit slop is not provided — on the fine-pointer rhythm this means gaps between adjacent controls use `md` (8px) or larger, never `sm` (4px).

## Semantics

- Use platform controls when they meet the spec; fake div/buttons must reconstruct role, name, and keyboard.
- Images that convey meaning have text alternatives; decorative images are ignored by AT.
- Form fields have persistent labels (not placeholder-only). Errors are linked to the field and listed in text.
- Live updates (toasts, validation) use appropriate live regions / announcers without spamming.

## Motion and zoom

- Honor reduced motion: no required information in animation only; durations near 0.
- Web: do not disable pinch-zoom or set a maximum scale that blocks 200% zoom (WCAG 1.4.4 / 1.4.10 as applicable).
- Reflow: content remains usable at 320 CSS px width (web) and equivalent narrow windows.

## Content

- Language of the page/view is set. Mixed-language strings are marked.
- Do not instruct users by color or position alone (“click the green button on the left”).

## Evidence

For each component in `07-components.md`, implementations should record:

1. Keyboard path
2. AT name/role/state (inspector or screenshot of a11y tree)
3. Contrast spot-check on reference **and** dark
4. High-contrast kit still operable

Store visual evidence under `screenshots/` as documented there.
