import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip, Button } from "@toutpt/lumen-react";

const meta: Meta<typeof Tooltip> = {
  title: "React Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  argTypes: {
    content: { control: "text", description: "Tooltip content" },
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
      description: "Preferred placement (default: top)",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  args: { content: "Save changes" },
  render: (args) => (
    <div style={{ padding: "2rem" }}>
      <Tooltip {...args}>
        <Button variant="primary">Save</Button>
      </Tooltip>
    </div>
  ),
};

export const Bottom: Story = {
  args: { content: "Added to favorites", placement: "bottom" },
  render: (args) => (
    <div style={{ padding: "2rem" }}>
      <Tooltip {...args}>
        <Button variant="secondary">Favorite</Button>
      </Tooltip>
    </div>
  ),
};

export const LongContent: Story = {
  args: {
    content:
      "This longer tooltip wraps onto multiple lines when it exceeds the max width of the popup.",
    placement: "right",
  },
  render: (args) => (
    <div style={{ padding: "2rem" }}>
      <Tooltip {...args}>
        <Button variant="quiet">Details</Button>
      </Tooltip>
    </div>
  ),
};
