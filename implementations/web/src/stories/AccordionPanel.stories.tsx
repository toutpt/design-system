import type { Meta, StoryObj } from "@storybook/react";
import { AccordionPanel, TreeItem } from "@toutpt/lumen-react";

const meta: Meta<typeof AccordionPanel> = {
  title: "React Components/AccordionPanel",
  component: AccordionPanel,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text", description: "Section title (uppercase header)" },
    defaultOpen: { control: "boolean", description: "Initial open state" },
    badge: { control: "text", description: "Count badge in the header" },
  },
};

export default meta;

type Story = StoryObj<typeof AccordionPanel>;

export const Default: Story = {
  args: { title: "Explorer", defaultOpen: true },
  render: (args) => (
    <div style={{ width: "280px" }}>
      <AccordionPanel {...args}>
        <TreeItem label="src" expandable expanded onToggle={() => {}} />
        <TreeItem label="index.ts" depth={1} onClick={() => {}} />
        <TreeItem label="App.tsx" depth={1} onClick={() => {}} />
      </AccordionPanel>
    </div>
  ),
};

export const Collapsed: Story = {
  args: { title: "Outline", defaultOpen: false },
  render: (args) => (
    <div style={{ width: "280px" }}>
      <AccordionPanel {...args}>
        <TreeItem label="No content" />
      </AccordionPanel>
    </div>
  ),
};

export const WithBadge: Story = {
  args: { title: "Source Control", defaultOpen: true, badge: "3" },
  render: (args) => (
    <div style={{ width: "280px" }}>
      <AccordionPanel {...args}>
        <TreeItem label="main.ts" onClick={() => {}} />
        <TreeItem label="utils.ts" onClick={() => {}} />
        <TreeItem label="types.ts" onClick={() => {}} />
      </AccordionPanel>
    </div>
  ),
};
