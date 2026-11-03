import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox } from "@base-ui/react/checkbox";
import { CheckboxGroup } from "@base-ui/react/checkbox-group";
import { CheckboxGroupStyle, CheckboxStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof CheckboxGroup> = {
  title: "Components/CheckboxGroup",
  component: CheckboxGroup,
  argTypes: {
    defaultValue: {
      control: "object",
      description: "Default selected values",
    },
    disabled: {
      control: "boolean",
      description: "Whether the group is disabled",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof CheckboxGroup>;

const Option = ({
  value,
  children,
  disabled,
}: {
  value: string;
  children: string;
  disabled?: boolean;
}) => (
  <label>
    <Checkbox.Root
      className={CheckboxStyle.Checkbox}
      value={value}
      disabled={disabled}
    >
      <Checkbox.Indicator className={CheckboxStyle.Indicator}>✓</Checkbox.Indicator>
    </Checkbox.Root>
    {children}
  </label>
);

export const Default: Story = {
  render: () => (
    <CheckboxGroup
      className={CheckboxGroupStyle.CheckboxGroup}
      aria-label="Select your interests"
    >
      <Option value="sports">Sports</Option>
      <Option value="music">Music</Option>
      <Option value="technology">Technology</Option>
    </CheckboxGroup>
  ),
};

export const WithDefaultValue: Story = {
  args: {
    defaultValue: ["sports", "technology"],
  },
  render: (args) => (
    <CheckboxGroup
      className={CheckboxGroupStyle.CheckboxGroup}
      aria-label="Select your interests"
      {...args}
    >
      <Option value="sports">Sports</Option>
      <Option value="music">Music</Option>
      <Option value="technology">Technology</Option>
    </CheckboxGroup>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <CheckboxGroup
      className={CheckboxGroupStyle.CheckboxGroup}
      aria-label="Select options"
      style={{ display: "flex", gap: "1rem", flexDirection: "row" }}
    >
      <Option value="option1">Option 1</Option>
      <Option value="option2">Option 2</Option>
      <Option value="option3">Option 3</Option>
    </CheckboxGroup>
  ),
};
