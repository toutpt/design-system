import type { Meta, StoryObj } from "@storybook/react";
import { Chip } from "@toutpt/lumen-react";

const meta: Meta<typeof Chip> = {
  title: "React Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  argTypes: {
    children: { control: "text", description: "Chip label" },
    pressed: { control: "boolean", description: "Controlled pressed state" },
    defaultPressed: { control: "boolean", description: "Uncontrolled initial pressed state" },
    disabled: { control: "boolean", description: "Disabled state" },
  },
};

export default meta;

type Story = StoryObj<typeof Chip>;

export const Unpressed: Story = {
  args: { children: "Design" },
};

export const Pressed: Story = {
  args: { children: "Engineering", defaultPressed: true },
};

export const Disabled: Story = {
  args: { children: "Archived", disabled: true },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
      <Chip>All</Chip>
      <Chip defaultPressed>Active</Chip>
      <Chip>Design</Chip>
      <Chip>Engineering</Chip>
      <Chip disabled>Archived</Chip>
    </div>
  ),
};
