import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "@base-ui/react/input";
import { InputStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  argTypes: {
    placeholder: {
      control: "text",
      description: "Input placeholder",
    },
    defaultValue: {
      control: "text",
      description: "Default value",
    },
    disabled: {
      control: "boolean",
      description: "Whether the input is disabled",
    },
    readOnly: {
      control: "boolean",
      description: "Whether the input is read-only",
    },
    required: {
      control: "boolean",
      description: "Whether the input is required",
    },
    type: {
      control: "select",
      options: ["text", "password", "email", "number", "tel", "url"],
      description: "Input type",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: "Enter text...",
  },
  render: (args) => (
    <Input className={InputStyle.Input} {...args} />
  ),
};

export const WithValue: Story = {
  args: {
    defaultValue: "Sample text",
  },
  render: (args) => (
    <Input className={InputStyle.Input} {...args} />
  ),
};

export const Disabled: Story = {
  args: {
    placeholder: "Disabled input",
    disabled: true,
  },
  render: (args) => (
    <Input className={InputStyle.Input} {...args} />
  ),
};

export const ReadOnly: Story = {
  args: {
    defaultValue: "Read-only text",
    readOnly: true,
  },
  render: (args) => (
    <Input className={InputStyle.Input} {...args} />
  ),
};

export const Required: Story = {
  args: {
    placeholder: "Required field",
    required: true,
  },
  render: (args) => (
    <Input className={InputStyle.Input} {...args} />
  ),
};

export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Enter password...",
  },
  render: (args) => (
    <Input className={InputStyle.Input} {...args} />
  ),
};

export const Email: Story = {
  args: {
    type: "email",
    placeholder: "Enter email...",
  },
  render: (args) => (
    <Input className={InputStyle.Input} {...args} />
  ),
};

export const MultipleInputs: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "300px" }}>
      <Input className={InputStyle.Input} placeholder="Name" />
      <Input className={InputStyle.Input} type="email" placeholder="Email" />
      <Input className={InputStyle.Input} type="password" placeholder="Password" />
      <Input className={InputStyle.Input} placeholder="Disabled" disabled />
    </div>
  ),
};
