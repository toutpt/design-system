import type { Preview } from "@storybook/react";
import { themes } from "storybook/theming";
import "@toutpt/lumen-web-themes/themes.css";
import {
  registerVsxThemes,
  lumenThemeItems,
  vsxThemeItems,
} from "../src/vsx-bridge";

registerVsxThemes();

const preview: Preview = {
  decorators: [
    (Story, context) => {
      const theme: string = context.globals?.lumenTheme ?? "lumen";
      // Paint the canvas with the theme's own surface token so dark themes
      // (e.g. "dark", "vsx-dark-modern") get a dark background automatically.
      const canvasStyle = {
        minHeight: "100vh",
        background: "var(--lumen-color-surface)",
        color: "var(--lumen-color-on-surface)",
      } as const;
      if (theme.startsWith("vsx-")) {
        // A VSX theme only overrides --lumen-color-*; wrap it in the
        // lumen kit so typography, spacing, radius and elevation tokens
        // still resolve.
        return (
          <div data-lumen-theme="lumen">
            <div data-lumen-theme={theme} style={canvasStyle}>
              <Story />
            </div>
          </div>
        );
      }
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
      defaultValue: "lumen",
      toolbar: {
        icon: "paintbrush",
        dynamicTitle: true,
        items: [...lumenThemeItems, ...vsxThemeItems],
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
        brandTitle: "Lumen Design System - Base UI CSS",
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
