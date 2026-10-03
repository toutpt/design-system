# Platform: Native Android

Map kits to Compose `MaterialTheme` (preferred) or XML theme overlays. ColorScheme and Typography roles must match contract keys.

## Requirements

- Dynamic color is **opt-in per OEM**. Default is the kit’s static `primary`, not wallpaper-derived hues, unless the OEM kit says otherwise.
- `minInteractiveComponentSize` 48dp is acceptable (Android convention) and meets our 44px floor.
- TalkBack: contentDescription for icon-only; `stateDescription` for selected chips/toggles.
- Window insets (status, nav, IME, cutout) via `WindowInsets`.
- Font scale 1.0–2.0: layouts must not clip primary actions.
- Contrast: follow Android accessibility contrast preferences by switching to the high-contrast kit or raising outline strength.

## Back and system gestures

Do not place primary actions in gesture conflict zones without padding. Predictive back should not reveal unthemed white.

## Evidence

Phone compact + large tablet; light/dark; TalkBack pass on one form and one list screen per app.
