import type { Meta, StoryObj } from "@storybook/react";

import { AppShell } from "@toutpt/lumen-layout";

const meta: Meta<typeof AppShell> = {
  title: "Layout/AppShell",
  component: AppShell,
  tags: ["autodocs"],
  argTypes: {
    header: { description: "Leading header bar content" },
    sidePanel: { description: "Side panel content (inline-start)" },
    propertyPanel: { description: "Property panel content (inline-end)" },
    playgroundPanel: { description: "Playground panel content, docked under the main content" },
    maxWidth: { description: "Max inline size of the whole layout (default: content-max token)" },
    footer: { description: "Footer content" },
    children: { description: "Main page content" },
  },
};

export default meta;

type Story = StoryObj<typeof AppShell>;

const mainContent = (
  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
    <h2 style={{ margin: 0 }}>Main content</h2>
    <p style={{ margin: 0 }}>
      The app shell docks the side panel, property panel, and footer around this region, with
      the playground panel underneath. The layout is always centered and capped by maxWidth;
      below the expanded breakpoint everything stacks in a single column.
    </p>
  </div>
);

export const Full: Story = {
  args: {
    header: <strong>Lumen app</strong>,
    sidePanel: <div>Navigation lives here.</div>,
    propertyPanel: <div>Inspector properties live here.</div>,
    playgroundPanel: <div>Playground output sits under the main content.</div>,
    footer: <span>© Lumen design system</span>,
    children: mainContent,
  },
  render: (args) => (
    <div style={{ height: "70vh", border: "1px solid var(--lumen-color-outline)" }}>
      <AppShell {...args} />
    </div>
  ),
};

export const WithoutOptionalPanels: Story = {
  args: {
    children: mainContent,
  },
  render: (args) => (
    <div style={{ height: "50vh", border: "1px solid var(--lumen-color-outline)" }}>
      <AppShell {...args} />
    </div>
  ),
};

export const CustomMaxWidth: Story = {
  args: {
    header: <strong>Lumen app</strong>,
    sidePanel: <div>Navigation lives here.</div>,
    maxWidth: "960px",
    children: mainContent,
  },
  render: (args) => (
    <div style={{ height: "50vh", border: "1px solid var(--lumen-color-outline)" }}>
      <AppShell {...args} />
    </div>
  ),
};

export const HeaderWithPlaygroundPanelOnly: Story = {
  args: {
    header: <strong>Lumen app</strong>,
    playgroundPanel: <div>Only the playground panel is provided.</div>,
    children: mainContent,
  },
  render: (args) => (
    <div style={{ height: "50vh", border: "1px solid var(--lumen-color-outline)" }}>
      <AppShell {...args} />
    </div>
  ),
};
