# Platform: Native Windows

Target WinUI 3 / Windows App SDK unless a product documents WPF. Map kits to `ResourceDictionary` theme resources.

## Requirements

- Light/Dark follow `Application.RequestedTheme` / OS; High Contrast follow Windows contrast themes (do not fight `SystemColors`).
- Controls: prefer WinUI primitives styled with our tokens over custom drawing.
- UI Automation: every interactive element has Name, ControlType, and state (Toggle, Disabled, Selected).
- Snap layouts and compact width use the 4-column layout rules.
- Title bar and caption buttons stay native; do not paint a fake Windows 10 caption unless the product is locked to that shell.

## Token mapping (illustrative)

| Contract  | WinUI                                                                                                              |
| --------- | ------------------------------------------------------------------------------------------------------------------ |
| `surface` | `ApplicationPageBackgroundThemeBrush` override                                                                     |
| `primary` | Accent / `SystemAccentColor` override from OEM kit, not the user’s OS accent **unless** the OEM chooses to bind it |
| `target`  | Min 44 epx for pointer+touch; mouse-dense UIs still meet a11y when narration and contrast do                       |

OEM products that must ignore OS accent still must honor OS high contrast.

## Evidence

Screenshots on Windows 11 light, dark, and at least one High Contrast theme, plus oem-warm with contrast off.
