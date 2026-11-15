import type { Meta, StoryObj } from "@storybook/react";
import * as defaults from "@toutpt/lumen-react/defaults";

const { Option } = defaults;

const meta: Meta<typeof Option> = {
  title: "React Components/Option",
  component: Option,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Option>;

export const Default: Story = {
  args: {
    value: "apple",
    children: "Apple",
  },
  render: (args) => (
    <select defaultValue="apple">
      <Option {...args} />
      <Option value="banana">Banana</Option>
      <Option value="cherry">Cherry</Option>
    </select>
  ),
};

export const Selected: Story = {
  args: {
    value: "banana",
    children: "Banana (selected)",
  },
  render: (args) => (
    <select defaultValue="banana">
      <Option value="apple">Apple</Option>
      <Option {...args} />
      <Option value="cherry">Cherry</Option>
    </select>
  ),
};

export const Disabled: Story = {
  args: {
    value: "cherry",
    disabled: true,
    children: "Cherry (disabled)",
  },
  render: (args) => (
    <select defaultValue="apple">
      <Option value="apple">Apple</Option>
      <Option value="banana">Banana</Option>
      <Option {...args} />
    </select>
  ),
};
