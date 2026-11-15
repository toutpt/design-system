import type { Meta, StoryObj } from "@storybook/react";
import * as defaults from "@toutpt/lumen-react/defaults";

const meta: Meta<typeof defaults.Button> = {
  title: "React Components/Button",
  component: defaults.Button,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof defaults.Button>;

export const Default: Story = {
  args: {
    children: "Continue",
  },
};

export const Submit: Story = {
  args: {
    type: "submit",
    children: "Submit form",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: "Unavailable",
  },
};
