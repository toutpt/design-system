import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox } from "@base-ui/react/checkbox";
import { CheckboxStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  argTypes: {
    defaultChecked: {
      control: "boolean",
      description: "Default checked state",
    },
    disabled: {
      control: "boolean",
      description: "Whether the checkbox is disabled",
    },
    required: {
      control: "boolean",
      description: "Whether the checkbox is required",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: {
    children: "Checkbox label",
  },
  render: (args) => (
    <Checkbox className={CheckboxStyle.Checkbox} {...args} />
  ),
};

export const Checked: Story = {
  args: {
    children: "Checked checkbox",
    defaultChecked: true,
  },
  render: (args) => (
    <Checkbox className={CheckboxStyle.Checkbox} {...args} />
  ),
};

export const Disabled: Story = {
  args: {
    children: "Disabled checkbox",
    disabled: true,
  },
  render: (args) => (
    <Checkbox className={CheckboxStyle.Checkbox} {...args} />
  ),
};

export const DisabledChecked: Story = {
  args: {
    children: "Disabled checked checkbox",
    defaultChecked: true,
    disabled: true,
  },
  render: (args) => (
    <Checkbox className={CheckboxStyle.Checkbox} {...args} />
  ),
};

export const Required: Story = {
  args: {
    children: "Required checkbox",
    required: true,
  },
  render: (args) => (
    <Checkbox className={CheckboxStyle.Checkbox} {...args} />
  ),
};

export const MultipleCheckboxes: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <Checkbox className={CheckboxStyle.Checkbox}>Option 1</Checkbox>
      <Checkbox className={CheckboxStyle.Checkbox} defaultChecked>
        Option 2 (checked)
      </Checkbox>
      <Checkbox className={CheckboxStyle.Checkbox} disabled>
        Option 3 (disabled)
      </Checkbox>
      <Checkbox className={CheckboxStyle.Checkbox} disabled defaultChecked>
        Option 4 (disabled checked)
      </Checkbox>
    </div>
  ),
};
