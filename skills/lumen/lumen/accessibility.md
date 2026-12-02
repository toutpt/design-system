Accessibility rules. Normative for every component and every theme;
themes cannot weaken them. Self-contained summary; maintain with an LLM
from the accessibility spec in `specs/02-accessibility.md`.

Standards: WCAG 2.2 Level AA for the reference and dark themes. The
high-contrast theme is AAA-oriented / forced-colors: text contrast at
least 7:1 where practical, UI chrome at least 3:1, borders at least 2px.
Native Windows uses UI Automation names/roles/states and respects High
Contrast themes; native Android uses content descriptions, minimum touch
target size, TalkBack, and switch access. On web: accessible name, role,
and state; full keyboard support; no keyboard trap; honor
`prefers-reduced-motion` and `prefers-contrast`.

Color and contrast: normal text at least 4.5:1 against its background;
large text (18px regular or 14px bold) at least 3:1. UI components and
graphical objects that convey state at least 3:1 against adjacent colors
(WCAG 1.4.11). Focus ring at least 3:1 against the adjacent background,
at least 2px thick (2px + 4px offset in high contrast); never remove the
outline without an equivalent. Color is never the only indicator of state
(error, selected, required) — pair it with text, icon, or shape. Disabled
controls may drop below 4.5:1, but must then be removed from the tab
order or announced as disabled.

Keyboard and input: every pointer action is also available by keyboard.
Focus is always visible when navigating by keyboard. Tab order follows
reading order; no traps. Minimum target size is 44×44 CSS px
(`spacing.target`); on web fine pointers it may be 32×32 px (meets WCAG
2.2 AA 2.5.8); coarse pointers keep 44×44. Adjacent controls smaller than
44px need gaps of at least 8px (`spacing.md`), never 4px (`spacing.sm`).

Semantics: use platform controls when they meet the spec; fake widgets
must reconstruct role, name, and keyboard behavior. Meaningful images get
text alternatives; decorative images are ignored by assistive technology.
Form fields have persistent labels (never placeholder-only) and errors
linked to the field and listed in text. Live updates use live regions
without spamming.

Motion and zoom: honor reduced motion (no required information carried
only by animation). On web, never disable pinch-zoom or block 200% zoom.
Content must reflow and stay usable at 320 CSS px width.

Content: set the language of the page; mark mixed-language strings. Never
instruct users by color or position alone (for example "click the green
button on the left").
