import type { Meta, StoryObj } from "@storybook/react";
import { Separator } from "@base-ui/react/separator";
import { SeparatorStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Separator> = {
  title: "Components/Separator",
  component: Separator,
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "Separator orientation",
    },
    size: {
      control: "select",
      options: ["1", "2", "3", "4"],
      description: "Separator thickness",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Separator>;

export const Horizontal: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <div style={{ padding: "1rem" }}>
      <div>Content above</div>
      <Separator className={SeparatorStyle.Separator} {...args} />
      <div>Content below</div>
    </div>
  ),
};

export const Vertical: Story = {
  args: {
    orientation: "vertical",
    size: "2",
  },
  render: (args) => (
    <div style={{ display: "flex", gap: "1rem", padding: "1rem" }}>
      <div>Left content</div>
      <Separator className={SeparatorStyle.Separator} {...args} />
      <div>Right content</div>
    </div>
  ),
};

export const InMenu: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", padding: "1rem" }}>
      <div>Menu Item 1</div>
      <Separator className={SeparatorStyle.Separator} />
      <div>Menu Item 2</div>
      <div>Menu Item 3</div>
      <Separator className={SeparatorStyle.Separator} />
      <div>Menu Item 4</div>
    </div>
  ),
};
