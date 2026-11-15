import type { ComponentProps } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import * as defaults from "@toutpt/lumen-react/defaults";

const meta: Meta<typeof defaults.Checkbox> = {
  title: "React Components/Checkbox",
  component: defaults.Checkbox,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof defaults.Checkbox>;

const withLabel = (args: ComponentProps<typeof defaults.Checkbox>, text: string) => (
  <label
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--lumen-space-sm)",
      minHeight: "var(--lumen-space-target)",
      cursor: "pointer",
    }}
  >
    <defaults.Checkbox {...args} />
    {text}
  </label>
);

export const Default: Story = {
  render: (args) => withLabel(args, "Accept the terms"),
};

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
  render: (args) => withLabel(args, "Subscribed to updates"),
};

export const Indeterminate: Story = {
  args: {
    defaultChecked: true,
    indeterminate: true,
  },
  render: (args) => withLabel(args, "Partially selected"),
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => withLabel(args, "Unavailable option"),
};

export const DisabledChecked: Story = {
  args: {
    disabled: true,
    defaultChecked: true,
  },
  render: (args) => withLabel(args, "Locked in choice"),
};
