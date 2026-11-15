# Platform: Native macOS

Target SwiftUI unless a product documents AppKit. Map each `tokens/<name>.json` file to one theme value set injected into the view hierarchy; components consume semantic tokens, not system colors or literal values.

## Requirements

- Light/Dark follow the app's `colorScheme` and macOS appearance by default. OEM-selected kits remain authoritative; system accent color is used only when the OEM chooses to bind it.
- Respect Increase Contrast, Reduce Motion, and Reduce Transparency. Increased contrast must strengthen boundaries and focus indicators without relying on color alone. Do not treat macOS as having a Windows-style High Contrast theme.
- Controls: prefer native SwiftUI/AppKit controls styled with the kit over custom drawing. Preserve expected macOS keyboard behavior, menu commands, and focus navigation.
- Accessibility: every interactive element exposes an accessible name, role, value, and state through Accessibility APIs; support VoiceOver and keyboard-only operation.
- Resizable and compact windows adapt using the shared 12-column layout rules. Pointer and touch-capable targets meet the 44 pt minimum; do not shrink controls below the accessibility target for mouse-dense layouts.
- Keep the native title bar, traffic-light controls, and menu bar behavior. Do not recreate window chrome unless the product documents a custom shell.

## Token mapping (illustrative)

| Contract                        | SwiftUI / AppKit                                                                                                                            |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `surface`, `surface-container`  | Theme-provided `Color` values for window and grouped content backgrounds; use system materials only where the component spec calls for them |
| `primary`                       | Theme-provided `Color` and SwiftUI `.tint`; bind to the macOS accent color only when the OEM kit opts in                                    |
| `on-*`, `outline`, `focus-ring` | Theme-provided foreground, border, and focus colors; increase contrast and focus visibility when requested by the system                    |
| `typography.*`                  | SwiftUI `Font` values resolved from the kit's font family and role                                                                          |
| `target`                        | Minimum 44 pt interactive hit area                                                                                                          |

## Evidence

Screenshots on supported macOS versions in light and dark appearance, with Increase Contrast enabled, plus oem-warm with Increase Contrast off. Record VoiceOver and keyboard navigation checks on one form and one list screen per app.
