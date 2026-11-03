import type { Meta, StoryObj } from "@storybook/react";
import type { ComponentProps } from "react";
import { Checkbox } from "@base-ui/react/checkbox";
import { CheckboxStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Checkbox.Root> = {
  title: "Components/Checkbox",
  component: Checkbox.Root,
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

type Story = StoryObj<typeof Checkbox.Root>;

const CheckboxExample = ({
  label,
  ...props
}: ComponentProps<typeof Checkbox.Root> & { label: string }) => (
  <label>
    <Checkbox.Root className={CheckboxStyle.Checkbox} {...props}>
      <Checkbox.Indicator className={CheckboxStyle.Indicator}>✓</Checkbox.Indicator>
    </Checkbox.Root>
    {label}
  </label>
);

export const Default: Story = {
  render: (args) => <CheckboxExample {...args} label="Checkbox label" />,
};

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
  render: (args) => <CheckboxExample {...args} label="Checked checkbox" />,
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => <CheckboxExample {...args} label="Disabled checkbox" />,
};

export const DisabledChecked: Story = {
  args: {
    defaultChecked: true,
    disabled: true,
  },
  render: (args) => <CheckboxExample {...args} label="Disabled checked checkbox" />,
};

export const Required: Story = {
  args: {
    required: true,
  },
  render: (args) => <CheckboxExample {...args} label="Required checkbox" />,
};

export const MultipleCheckboxes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <CheckboxExample label="Option 1" />
      <CheckboxExample label="Option 2 (checked)" defaultChecked />
      <CheckboxExample label="Option 3 (disabled)" disabled />
      <CheckboxExample label="Option 4 (disabled checked)" disabled defaultChecked />
    </div>
  ),
};
