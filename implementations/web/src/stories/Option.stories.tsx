import type { Meta, StoryObj } from "@storybook/react";
import { Option } from "@base-ui/react/option";
import { OptionStyle } from "@toutpt/lumen-baseui-css";
import { Select } from "@base-ui/react/select";
import { SelectStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Option> = {
  title: "Components/Option",
  component: Option,
  argTypes: {
    value: {
      control: "text",
      description: "Option value",
    },
    disabled: {
      control: "boolean",
      description: "Whether the option is disabled",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Option>;

export const Default: Story = {
  args: {
    value: "option1",
    children: "Option 1",
  },
  render: (args) => (
    <Select className={SelectStyle.Select} defaultValue="option1">
      <Option className={OptionStyle.Option} {...args} />
      <Option className={OptionStyle.Option} value="option2">
        Option 2
      </Option>
      <Option className={OptionStyle.Option} value="option3">
        Option 3
      </Option>
    </Select>
  ),
};

export const Disabled: Story = {
  args: {
    value: "option1",
    children: "Disabled Option",
    disabled: true,
  },
  render: (args) => (
    <Select className={SelectStyle.Select} defaultValue="option2">
      <Option className={OptionStyle.Option} {...args} />
      <Option className={OptionStyle.Option} value="option2">
        Option 2 (selected)
      </Option>
      <Option className={OptionStyle.Option} value="option3">
        Option 3
      </Option>
    </Select>
  ),
};

export const MultipleOptions: Story = {
  args: {},
  render: () => (
    <Select className={SelectStyle.Select} placeholder="Select an option...">
      <Option className={OptionStyle.Option} value="apple">
        Apple
      </Option>
      <Option className={OptionStyle.Option} value="banana">
        Banana
      </Option>
      <Option className={OptionStyle.Option} value="orange">
        Orange
      </Option>
      <Option className={OptionStyle.Option} value="grape" disabled>
        Grape (disabled)
      </Option>
      <Option className={OptionStyle.Option} value="strawberry">
        Strawberry
      </Option>
    </Select>
  ),
};
