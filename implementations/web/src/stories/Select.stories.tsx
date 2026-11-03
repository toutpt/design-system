import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "@base-ui/react/select";
import { SelectStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Select> = {
  title: "Components/Select",
  component: Select,
  argTypes: {
    placeholder: {
      control: "text",
      description: "Select placeholder",
    },
    defaultValue: {
      control: "text",
      description: "Default selected value",
    },
    disabled: {
      control: "boolean",
      description: "Whether the select is disabled",
    },
    required: {
      control: "boolean",
      description: "Whether the select is required",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Select>;

export const Default: Story = {
  args: {
    placeholder: "Select an option...",
  },
  render: (args) => (
    <Select className={SelectStyle.Select} {...args}>
      <Select.Option value="option1">Option 1</Select.Option>
      <Select.Option value="option2">Option 2</Select.Option>
      <Select.Option value="option3">Option 3</Select.Option>
    </Select>
  ),
};

export const WithDefaultValue: Story = {
  args: {
    defaultValue: "option2",
  },
  render: (args) => (
    <Select className={SelectStyle.Select} {...args}>
      <Select.Option value="option1">Option 1</Select.Option>
      <Select.Option value="option2">Option 2</Select.Option>
      <Select.Option value="option3">Option 3</Select.Option>
    </Select>
  ),
};

export const Disabled: Story = {
  args: {
    placeholder: "Disabled select",
    disabled: true,
  },
  render: (args) => (
    <Select className={SelectStyle.Select} {...args}>
      <Select.Option value="option1">Option 1</Select.Option>
      <Select.Option value="option2">Option 2</Select.Option>
      <Select.Option value="option3">Option 3</Select.Option>
    </Select>
  ),
};

export const Required: Story = {
  args: {
    placeholder: "Required select",
    required: true,
  },
  render: (args) => (
    <Select className={SelectStyle.Select} {...args}>
      <Select.Option value="option1">Option 1</Select.Option>
      <Select.Option value="option2">Option 2</Select.Option>
      <Select.Option value="option3">Option 3</Select.Option>
    </Select>
  ),
};
