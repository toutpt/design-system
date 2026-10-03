# Link

Links navigate to a resource or another location. Use a button for an action
that does not navigate.

## YAML keys

- `link` (+ `hover`, `visited`, `disabled` when applicable)

## Anatomy and behavior

- Use a native `<a href>` with concise link text that describes its
  destination. Avoid empty, icon-only links without an accessible name.
- Use `primary` for the link color and `body-md` for inline links. Underline
  text by default or provide an equally clear non-color distinction.
- Preserve browser link behavior, including open-in-new-tab and copy-link.
  Do not use `role="link"` on a button.
- Keyboard users reach links with Tab and activate with Enter. Provide visible
  focus. Hover and visited states remain distinguishable without compromising
  contrast.
- A disabled link is generally omitted; if unavailable content must remain
  visible, explain why in adjacent text instead of presenting a dead link.

## Evidence

Capture the link examples in all four kits as
`screenshots/components/link/{theme}-showcase.png`.
