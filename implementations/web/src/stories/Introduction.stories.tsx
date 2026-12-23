import type { Meta, StoryObj } from "@storybook/react";
import "@toutpt/lumen-web-themes/themes.css";

const meta: Meta = {
  title: "Introduction",
  component: () => null,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Welcome: Story = {
  args: {},
  render: () => (
    <div
      style={{
        padding: "2rem",
        maxWidth: "800px",
        margin: "0 auto",
        fontFamily: "var(--lumen-font-family-body-md)",
        color: "var(--lumen-color-on-surface)",
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: "var(--lumen-font-weight-label-lg)",
          marginBottom: "1.5rem",
          color: "var(--lumen-color-primary)",
        }}
      >
        Lumen Design System - React Components
      </h1>
      <p
        style={{
          fontSize: "1.1rem",
          lineHeight: "1.6",
          marginBottom: "1.5rem",
        }}
      >
        This Storybook showcases the components from the
        <code
          style={{
            background: "var(--lumen-color-surface-container)",
            padding: "0.2rem 0.4rem",
            borderRadius: "4px",
          }}
        >
          @toutpt/lumen-react
        </code>
        and
        <code
          style={{
            background: "var(--lumen-color-surface-container)",
            padding: "0.2rem 0.4rem",
            borderRadius: "4px",
          }}
        >
          @toutpt/lumen-css-modules
        </code>
        packages. Each component is styled using CSS modules with semantic Lumen design tokens.
      </p>

      <h2
        style={{
          fontSize: "1.5rem",
          fontWeight: "var(--lumen-font-weight-label-md)",
          margin: "2rem 0 1rem 0",
        }}
      >
        Features
      </h2>
      <ul
        style={{
          listStyle: "disc",
          paddingLeft: "2rem",
          lineHeight: "1.8",
        }}
      >
        <li>Semantic CSS modules for each Base UI component</li>
        <li>Themable using Lumen design tokens (--lumen-*)</li>
        <li>Accessible by default</li>
        <li>Multiple variants and states for each component</li>
        <li>TypeScript support with typed class exports</li>
      </ul>

      <h2
        style={{
          fontSize: "1.5rem",
          fontWeight: "var(--lumen-font-weight-label-md)",
          margin: "2rem 0 1rem 0",
        }}
      >
        Theming
      </h2>
      <p
        style={{
          lineHeight: "1.6",
          marginBottom: "1rem",
        }}
      >
        Components use CSS custom properties (--lumen-*) for all theme values. Switch themes by
        changing the <code>data-lumen-theme</code> attribute on the HTML element, or by importing
        different theme CSS files from
        <code>@toutpt/lumen-web-themes</code>.
      </p>

      <h2
        style={{
          fontSize: "1.5rem",
          fontWeight: "var(--lumen-font-weight-label-md)",
          margin: "2rem 0 1rem 0",
        }}
      >
        Navigation
      </h2>
      <p style={{ lineHeight: "1.6" }}>
        Use the sidebar to explore all available components. Each story demonstrates the component's
        various variants, states, and usage patterns.
      </p>
    </div>
  ),
};
