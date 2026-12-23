import type { Meta, StoryObj } from "@storybook/react";
import { Popover, Button } from "@toutpt/lumen-react";

const meta: Meta<typeof Popover> = {
  title: "React Components/Popover",
  component: Popover,
  tags: ["autodocs"],
  argTypes: {
    content: { control: "text", description: "Popover body content" },
    placement: {
      control: "select",
      options: [
        "top",
        "bottom",
        "left",
        "right",
        "top-start",
        "top-end",
        "bottom-start",
        "bottom-end",
      ],
      description: "Preferred placement (default: bottom)",
    },
    noPadding: {
      control: "boolean",
      description: "Remove padding and border for custom composed content",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  args: { content: "Popover content goes here." },
  render: (args) => (
    <div style={{ padding: "2rem" }}>
      <Popover {...args}>
        <Button variant="primary">Open popover</Button>
      </Popover>
    </div>
  ),
};

export const InteractiveContent: Story = {
  render: () => (
    <div style={{ padding: "2rem" }}>
      <Popover
        content={
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <strong>Actions</strong>
            <Button variant="secondary">Edit</Button>
            <Button variant="quiet">Delete</Button>
          </div>
        }
      >
        <Button variant="primary">Open menu</Button>
      </Popover>
    </div>
  ),
};

export const Top: Story = {
  args: { content: "Placed above the trigger", placement: "top" },
  render: (args) => (
    <div style={{ padding: "4rem 2rem" }}>
      <Popover {...args}>
        <Button variant="secondary">Top placement</Button>
      </Popover>
    </div>
  ),
};

export const NoPadding: Story = {
  render: () => (
    <div style={{ padding: "2rem" }}>
      <Popover
        noPadding
        content={
          <div style={{ display: "flex", flexDirection: "column" }}>
            <Button variant="quiet">Profile</Button>
            <Button variant="quiet">Settings</Button>
            <Button variant="quiet">Sign out</Button>
          </div>
        }
      >
        <Button variant="primary">Account menu</Button>
      </Popover>
    </div>
  ),
};
