---
name: lumen-baseui
description: Use when building React UI with Base UI primitives and the @toutpt/lumen-baseui-css style package; explains component-to-style lookup and accessible composition patterns.
---

# Lumen Base UI

Use Base UI for behavior and `@toutpt/lumen-baseui-css` for Lumen CSS-module classes. Base UI components are unstyled and do not bundle CSS; the style package supplies typed class maps, not React components. Import primitives from `@base-ui/react/<component>` and the corresponding `*Style` export from `@toutpt/lumen-baseui-css`.

Load a Lumen theme stylesheet in the host application before using these styles. The component CSS consumes `--lumen-*` custom properties; it does not define the theme tokens.

## Base UI documentation

Use the Base UI documentation as the source of truth for imports, component anatomy, props, state attributes, and accessibility behavior. Parts that render HTML elements accept `className`; apply the matching Lumen style-map class to each part.

- [LLM documentation index](https://base-ui.com/llms.txt)
- [Quick start](https://base-ui.com/react/overview/quick-start.md)
- [Styling](https://base-ui.com/react/handbook/styling.md)
- [Composition](https://base-ui.com/react/handbook/composition.md)
- [Accessibility](https://base-ui.com/react/overview/accessibility.md)
- [Button API](https://base-ui.com/react/components/button.md)
- [Tabs API](https://base-ui.com/react/components/tabs.md)

Use component-specific documented data attributes and CSS variables for state and geometry. Check that the selectors in the matching Lumen CSS module target attributes exposed by the current component API.

When composing a Base UI part with a custom component through `render`, the custom component must forward the ref and pass all received props to its underlying DOM node. Follow the composition guide for prop and class merging behavior.

## Find styles by component name

1. Open `implementations/web-baseui-css/src/index.ts` and find the named export `<Component>Style` (for example, `ButtonStyle` or `TabsStyle`). This barrel is the authoritative list of available style maps.
2. Follow that export to its component directory under `implementations/web-baseui-css/src/`. Component directory names use kebab case: `CheckboxGroupStyle` maps to `checkbox-group`.
3. Read that directory's `<component>.module.css` and `index.ts`. The CSS module's exported keys identify the class names; the component `index.ts` assembles them into the style map. Apply each class to the matching Base UI part, not to an unrelated wrapper. Check the linked component API before writing selectors for state attributes or CSS variables.
4. Treat `lib/` as generated package output. Edit and inspect `src/`; do not invent class keys or handwrite the package's generated class names.

For example, `ButtonStyle` is exported by `src/index.ts`, assembled in `src/button/index.ts`, and its `Button` key comes from `src/button/button.module.css`. `TabsStyle` follows the same pattern through `src/tabs/`.

## Simple component

A button uses the `Button` primitive and the `Button` class from its style map:

```tsx
import { Button } from "@base-ui/react/button";
import { ButtonStyle } from "@toutpt/lumen-baseui-css";

export function SaveButton() {
  return (
    <Button className={ButtonStyle.Button} data-variant="primary">
      Save changes
    </Button>
  );
}
```

Keep visible text or another accessible name. Use the primitive's native disabled and focus behavior; don't simulate it with styling alone.

Use `Button` for actions, not links. Specify `type="submit"` explicitly when the button submits a form; see the linked Button API.

## Composed component

For a compound component, map each Base UI part to the corresponding key in the component style map. This Tabs example uses `TabsStyle.Tabs`, `List`, `Tab`, `Indicator`, and `Panel` from `src/tabs/tabs.module.css`:

```tsx
import { Tabs } from "@base-ui/react/tabs";
import { TabsStyle } from "@toutpt/lumen-baseui-css";

export function AccountTabs() {
  return (
    <Tabs.Root defaultValue="profile" className={TabsStyle.Tabs}>
      <Tabs.List className={TabsStyle.List}>
        <Tabs.Tab value="profile" className={TabsStyle.Tab}>
          Profile
        </Tabs.Tab>
        <Tabs.Tab value="security" className={TabsStyle.Tab}>
          Security
        </Tabs.Tab>
        <Tabs.Indicator className={TabsStyle.Indicator} />
      </Tabs.List>
      <Tabs.Panel value="profile" className={TabsStyle.Panel}>
        Profile settings
      </Tabs.Panel>
      <Tabs.Panel value="security" className={TabsStyle.Panel}>
        Security settings
      </Tabs.Panel>
    </Tabs.Root>
  );
}
```

Let Base UI provide tab roles, selected state, keyboard interaction, and tab/panel relationships. Give every tab a distinct visible name, keep panels associated with their matching values, and retain visible focus styling from the style map.

For other compositions, use Base UI's `render` prop when a custom component must replace a part's rendered element. That component must forward refs and spread the received props, as described in the linked composition guide.
