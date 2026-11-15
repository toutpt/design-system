# Link

Links navigate to a resource or another location. Use a button for an action
that does not navigate.

Inspiration: [shadcn/ui Typography](https://ui.shadcn.com/docs/components/typography)
(shadcn has no dedicated link component; link-as-text styling lives in its
typography styles — primary-colored, underlined inline text).

## YAML keys

- `link` (+ `hover`, `visited`, `disabled` when applicable)

## Anatomy and behavior

- Use a native `<a href>` with concise link text that describes its
  destination. Avoid empty, icon-only links without an accessible name.
- Use `primary` for the link color and `body-md` for inline links. The text
  is underlined in every state, so the link is never conveyed by color alone.
- Preserve browser link behavior, including open-in-new-tab and copy-link.
  Do not use `role="link"` on a button. Opens in the same tab by default;
  `target`/`rel` pass through untouched.
- Keyboard users reach links with Tab and activate with Enter. Focus shows a
  2px `focus-ring` outline offset by `spacing.focus-offset`. Hover switches to
  `primary-hover`; visited keeps `primary` so contrast is never compromised.
- The interactive area is at least `spacing.target` high.
- A disabled link is removed from the tab order, exposed as `aria-disabled`,
  cannot be activated, and uses the disabled tokens. A disabled link is
  generally omitted; if unavailable content must remain visible, explain why
  in adjacent text instead of presenting a dead link.

## Evidence

Capture the link examples in all four kits as
`screenshots/components/link/{theme}-showcase.png`.
