import type { Meta, StoryObj } from "@storybook/react";
import { Divider } from "@toutpt/lumen-react";

const meta: Meta<typeof Divider> = {
  title: "React Components/Divider",
  component: Divider,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "Separator direction",
    },
    label: { control: "text", description: "Accessible name for the separator" },
  },
};

export default meta;

type Story = StoryObj<typeof Divider>;

export const Horizontal: Story = {
  render: () => (
    <div style={{ width: "320px" }}>
      <p>Content above</p>
      <Divider />
      <p>Content below</p>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem", height: "40px" }}>
      <span>Left</span>
      <Divider orientation="vertical" />
      <span>Right</span>
    </div>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <div style={{ width: "320px" }}>
      <p>Section one</p>
      <Divider label="Section separator" />
      <p>Section two</p>
    </div>
  ),
};
