import type { Meta, StoryObj } from "@storybook/react";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Toggle> = {
  title: "Components/Toggle",
  component: Toggle,
  argTypes: {
    defaultPressed: {
      control: "boolean",
      description: "Default pressed state",
    },
    disabled: {
      control: "boolean",
      description: "Whether the toggle is disabled",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Toggle>;

export const Default: Story = {
  args: {
    children: "Toggle",
  },
  render: (args) => (
    <Toggle className={ToggleStyle.Toggle} {...args} />
  ),
};

export const Pressed: Story = {
  args: {
    children: "Pressed toggle",
    defaultPressed: true,
  },
  render: (args) => (
    <Toggle className={ToggleStyle.Toggle} {...args} />
  ),
};

export const Disabled: Story = {
  args: {
    children: "Disabled toggle",
    disabled: true,
  },
  render: (args) => (
    <Toggle className={ToggleStyle.Toggle} {...args} />
  ),
};

export const MultipleToggles: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
      <Toggle className={ToggleStyle.Toggle}>Bold</Toggle>
      <Toggle className={ToggleStyle.Toggle}>Italic</Toggle>
      <Toggle className={ToggleStyle.Toggle}>Underline</Toggle>
      <Toggle className={ToggleStyle.Toggle} defaultPressed>
        Strike-through (on)
      </Toggle>
      <Toggle className={ToggleStyle.Toggle} disabled>
        Disabled
      </Toggle>
    </div>
  ),
};
