import type { Meta, StoryObj } from "@storybook/react";
import * as defaults from "@toutpt/lumen-react/defaults";

const meta: Meta<typeof defaults.Tooltip> = {
  title: "React Components/Tooltip",
  component: defaults.Tooltip,
  tags: ["autodocs"],
  argTypes: {
    content: { description: "Tooltip text shown on hover or focus" },
    children: { description: "The wrapped trigger element" },
    placement: { description: "Preferred placement relative to the trigger (default: top)" },
  },
};

export default meta;

type Story = StoryObj<typeof defaults.Tooltip>;

export const Default: Story = {
  args: {
    content: "Save changes",
  },
  render: (args) => (
    <div style={{ padding: "var(--lumen-space-md)" }}>
      <defaults.Tooltip {...args}>
        <defaults.Button>Save</defaults.Button>
      </defaults.Tooltip>
    </div>
  ),
};

export const BottomPlacement: Story = {
  args: {
    content: "Added to favorites",
    placement: "bottom",
  },
  render: (args) => (
    <div style={{ padding: "var(--lumen-space-md)" }}>
      <defaults.Tooltip {...args}>
        <defaults.Button>Favorite</defaults.Button>
      </defaults.Tooltip>
    </div>
  ),
};

export const LongContent: Story = {
  args: {
    content: "This longer tooltip wraps onto multiple lines when it exceeds the max width.",
    placement: "right",
  },
  render: (args) => (
    <div style={{ padding: "var(--lumen-space-md)" }}>
      <defaults.Tooltip {...args}>
        <defaults.Button>Details</defaults.Button>
      </defaults.Tooltip>
    </div>
  ),
};
