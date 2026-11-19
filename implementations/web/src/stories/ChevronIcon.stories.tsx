import type { Meta, StoryObj } from "@storybook/react";
import { ChevronIcon } from "@toutpt/lumen-react";

const meta: Meta<typeof ChevronIcon> = {
  title: "React Components/ChevronIcon",
  component: ChevronIcon,
  tags: ["autodocs"],
  argTypes: {
    direction: {
      control: "select",
      options: ["right", "down"],
      description: "Chevron direction (right=collapsed, down=expanded)",
    },
    size: { control: "number", description: "Rendered pixel size (default: 16)" },
  },
};

export default meta;

type Story = StoryObj<typeof ChevronIcon>;

export const Right: Story = {
  args: { direction: "right" },
};

export const Down: Story = {
  args: { direction: "down" },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <ChevronIcon direction="right" size={12} />
      <ChevronIcon direction="right" size={16} />
      <ChevronIcon direction="right" size={20} />
      <ChevronIcon direction="right" size={24} />
      <ChevronIcon direction="down" size={16} />
      <ChevronIcon direction="down" size={20} />
    </div>
  ),
};
