import { useEffect } from "react";
import type { Preview } from "@storybook/react";
import { themes } from "storybook/theming";
import "@toutpt/lumen-web-themes/themes.css";

const themeItems = [
  { value: "reference", title: "Reference (system)" },
  { value: "reference-dark", title: "Dark" },
  { value: "high-contrast", title: "High contrast" },
  { value: "oem-warm", title: "OEM warm" },
];

const preview: Preview = {
  decorators: [
    (Story, context) => {
      const theme: string = context.globals?.lumenTheme ?? "reference";
      // Portal-rendered content (popovers, tooltips) mounts on document.body,
      // outside this wrapper, so the theme attribute must also live on <html>
      // for CSS variables to resolve inside portals.
      useEffect(() => {
        const prev = document.documentElement.getAttribute("data-lumen-theme");
        document.documentElement.setAttribute("data-lumen-theme", theme);
        return () => {
          if (prev === null) document.documentElement.removeAttribute("data-lumen-theme");
          else document.documentElement.setAttribute("data-lumen-theme", prev);
        };
      }, [theme]);
      // Paint the canvas with the theme's own surface token so dark themes
      // get a dark background automatically.
      const canvasStyle = {
        minHeight: "100vh",
        background: "var(--lumen-color-surface)",
        color: "var(--lumen-color-on-surface)",
      } as const;
      return (
        <div data-lumen-theme={theme} style={canvasStyle}>
          <Story />
        </div>
      );
    },
  ],
  globalTypes: {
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
