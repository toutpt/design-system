import type { Meta, StoryObj } from "@storybook/react";
import * as defaults from "@toutpt/lumen-react/defaults";

const meta: Meta<typeof defaults.Input> = {
  title: "React Components/Input",
  component: defaults.Input,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof defaults.Input>;

export const Default: Story = {
  args: {
    type: "text",
    placeholder: "Enter text…",
    "aria-label": "Text field",
  },
};

export const Disabled: Story = {
  args: {
    type: "text",
    placeholder: "Disabled field",
    disabled: true,
    "aria-label": "Disabled text field",
  },
};

export const WithValue: Story = {
  args: {
    type: "text",
    defaultValue: "Prefilled value",
    "aria-label": "Text field with value",
  },
};

export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Enter password…",
    "aria-label": "Password field",
  },
};

export const Email: Story = {
  args: {
    type: "email",
    placeholder: "name@example.com",
    "aria-label": "Email field",
  },
};
