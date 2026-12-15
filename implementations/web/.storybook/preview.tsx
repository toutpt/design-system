import { useEffect } from "react";
import type { Preview } from "@storybook/react";
import { themes } from "storybook/theming";
import "@toutpt/lumen-web-themes/themes.css";

const themeItems = [
  { value: "reference", title: "Reference (system)" },
  { value: "reference-light", title: "Reference (light)" },
  { value: "reference-dark", title: "Dark" },
  { value: "high-contrast", title: "High contrast" },
  { value: "oem-warm", title: "OEM warm" },
];

const preview: Preview = {
  decorators: [
    (Story, context) => {
      const theme: string = context.globals?.lumenTheme ?? "reference";
      const density: string = context.globals?.lumenDensity ?? "compact";
      // Portal-rendered content (popovers, tooltips) mounts on document.body,
      // outside this wrapper, so the theme attribute must also live on <html>
      // for CSS variables to resolve inside portals.
      useEffect(() => {
        const root = document.documentElement;
        const prevTheme = root.dataset.lumenTheme;
        const prevDensity = root.dataset.lumenDensity;
        root.dataset.lumenTheme = theme;
        root.dataset.lumenDensity = density;
        return () => {
          if (prevTheme === undefined) delete root.dataset.lumenTheme;
          else root.dataset.lumenTheme = prevTheme;
          if (prevDensity === undefined) delete root.dataset.lumenDensity;
          else root.dataset.lumenDensity = prevDensity;
        };
      }, [theme, density]);
      // Paint the canvas with the theme's own surface token so dark themes
      // get a dark background automatically.
      const canvasStyle = {
        minHeight: "100vh",
        background: "var(--lumen-color-surface)",
        color: "var(--lumen-color-on-surface)",
      } as const;
      return (
        <div data-lumen-theme={theme} data-lumen-density={density} style={canvasStyle}>
          <Story />
        </div>
      );
    },
  ],
  globalTypes: {
    lumenDensity: {
      title: "Density",
      defaultValue: "compact",
      toolbar: {
        dynamicTitle: true,
        items: [
          { value: "compact", title: "Compact (pointer adaptive)" },
          { value: "comfortable", title: "Comfortable" },
        ],
      },
    },
    lumenTheme: {
      title: "Theme",
      defaultValue: "reference",
      toolbar: {
        icon: "paintbrush",
        dynamicTitle: true,
        items: themeItems,
      },
    },
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      theme: {
        ...themes.light,
        brandTitle: "Lumen Design System",
        brandUrl: "https://github.com/toutpt/design-system",
      },
    },
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#1a1a1a" },
      ],
    },
  },
};

export default preview;
