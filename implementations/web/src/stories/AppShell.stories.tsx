import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { AppShell } from "@toutpt/lumen-layout";
import { AccordionPanel, TreeItem } from "@toutpt/lumen-react";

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

/** IDE-style side panel: stacked AccordionPanel sections filled with TreeItem rows. */
function SidePanelDemo() {
  const [open, setOpen] = useState<Record<string, boolean>>({
    explorer: true,
    outline: true,
    timeline: false,
  });
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    root: true,
    implementations: true,
    "web-layout": false,
  });
  const [selected, setSelected] = useState<string>("app-shell");

  const toggleSection = (name: string) => (next: boolean) =>
    setOpen((prev) => ({ ...prev, [name]: next }));
  const toggleFolder = (name: string) => () =>
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  const select = (name: string) => () => setSelected(name);

  const folder = (name: string, label: string, depth: number) => (
    <TreeItem
      key={name}
      label={label}
      depth={depth}
      expandable
      expanded={expanded[name]}
      onToggle={toggleFolder(name)}
    />
  );
  const file = (name: string, label: string, depth: number, trailing?: string) => (
    <TreeItem
      key={name}
      label={label}
      depth={depth}
      selected={selected === name}
      trailing={trailing}
      onClick={select(name)}
    />
  );

  return (
    <div>
      <AccordionPanel
        title="Explorer"
        open={open.explorer}
        onOpenChange={toggleSection("explorer")}
        badge="3"
        actions={<span aria-hidden="true">•••</span>}
      >
        {folder("root", "LUMEN-DESIGN-SYSTEM", 0)}
        {expanded.root ? (
          <>
            {folder("implementations", "implementations", 1)}
            {expanded.implementations ? (
              <>
                {folder("web-layout", "web-layout", 2)}
                {expanded["web-layout"] ? (
                  <>
                    {folder("src", "src", 3)}
                    {file("app-shell", "AppShell.tsx", 4)}
                    {file("accordion-panel", "AccordionPanel.tsx", 4)}
                    {file("tree-item", "TreeItem.tsx", 4)}
                  </>
                ) : (
                  file("web-layout-src", "src", 3)
                )}
                {file("package-json", "package.json", 2)}
              </>
            ) : null}
            {file("design-md", "DESIGN.md", 1)}
            {file("readme", "README.md", 1)}
          </>
        ) : null}
      </AccordionPanel>
      <AccordionPanel
        title="Outline"
        open={open.outline}
        onOpenChange={toggleSection("outline")}
        actions={<span aria-hidden="true">•••</span>}
      >
        {file("outline-shell", "AppShell", 0)}
        {file("outline-panel", "AccordionPanel", 0)}
        {file("outline-tree", "TreeItem", 0)}
      </AccordionPanel>
      <AccordionPanel
        title="Timeline"
        open={open.timeline}
        onOpenChange={toggleSection("timeline")}
        badge="1"
      >
        {file("timeline-commit", "chore: update package versions", 0, "2h ago")}
      </AccordionPanel>
    </div>
  );
}

export const WithSidePanelSections: Story = {
  args: {
    header: <strong>Lumen app</strong>,
    children: mainContent,
  },
  render: (args) => (
    <div style={{ height: "70vh", border: "1px solid var(--lumen-color-outline)" }}>
      <AppShell {...args} sidePanel={<SidePanelDemo />} />
    </div>
  ),
};
