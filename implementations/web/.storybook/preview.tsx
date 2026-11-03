import type { Preview } from "@storybook/react";
import "@toutpt/lumen-web-themes/themes.css";

const preview: Preview = {
  decorators: [
    (Story) => (
      <div data-theme="reference">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      theme: {
        base: "light",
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
