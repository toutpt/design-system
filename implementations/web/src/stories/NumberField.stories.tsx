import type { Meta, StoryObj } from "@storybook/react";
import { NumberField } from "@base-ui/react/number-field";
import { NumberFieldStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof NumberField.Root> = {
  title: "Components/NumberField",
  component: NumberField.Root,
  argTypes: {
    defaultValue: {
      control: "number",
      description: "Default value",
    },
    min: {
      control: "number",
      description: "Minimum value",
    },
    max: {
      control: "number",
      description: "Maximum value",
    },
    step: {
      control: "number",
      description: "Step increment",
    },
    disabled: {
      control: "boolean",
      description: "Whether the field is disabled",
    },
    required: {
      control: "boolean",
      description: "Whether the field is required",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof NumberField.Root>;

export const Default: Story = {
  args: {
    defaultValue: 0,
  },
  render: (args) => (
    <NumberField.Root className={NumberFieldStyle.NumberField} {...args}>
      <NumberField.Input className={NumberFieldStyle.Input} />
      <NumberField.IncrementTrigger className={NumberFieldStyle.IncrementTrigger}>
        +
      </NumberField.IncrementTrigger>
      <NumberField.DecrementTrigger className={NumberFieldStyle.DecrementTrigger}>
        -
      </NumberField.DecrementTrigger>
    </NumberField.Root>
  ),
};

export const WithRange: Story = {
  args: {
    defaultValue: 5,
    min: 0,
    max: 10,
    step: 1,
  },
  render: (args) => (
    <NumberField.Root className={NumberFieldStyle.NumberField} {...args}>
      <NumberField.Input className={NumberFieldStyle.Input} />
      <NumberField.IncrementTrigger className={NumberFieldStyle.IncrementTrigger}>
        +
      </NumberField.IncrementTrigger>
      <NumberField.DecrementTrigger className={NumberFieldStyle.DecrementTrigger}>
        -
      </NumberField.DecrementTrigger>
    </NumberField.Root>
  ),
};

export const WithFloats: Story = {
  args: {
    defaultValue: 0.5,
    min: 0,
    max: 1,
    step: 0.1,
  },
  render: (args) => (
    <NumberField.Root className={NumberFieldStyle.NumberField} {...args}>
      <NumberField.Input className={NumberFieldStyle.Input} />
      <NumberField.IncrementTrigger className={NumberFieldStyle.IncrementTrigger}>
        +
      </NumberField.IncrementTrigger>
      <NumberField.DecrementTrigger className={NumberFieldStyle.DecrementTrigger}>
        -
      </NumberField.DecrementTrigger>
    </NumberField.Root>
  ),
};

export const Disabled: Story = {
  args: {
    defaultValue: 5,
    disabled: true,
  },
  render: (args) => (
    <NumberField.Root className={NumberFieldStyle.NumberField} {...args}>
      <NumberField.Input className={NumberFieldStyle.Input} />
      <NumberField.IncrementTrigger className={NumberFieldStyle.IncrementTrigger}>
        +
      </NumberField.IncrementTrigger>
      <NumberField.DecrementTrigger className={NumberFieldStyle.DecrementTrigger}>
        -
      </NumberField.DecrementTrigger>
    </NumberField.Root>
  ),
};

export const WithLabel: Story = {
  args: {
    defaultValue: 1,
    min: 1,
    max: 100,
  },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <label style={{ fontSize: "0.875rem", fontWeight: "var(--lumen-font-weight-label-sm)" }}>
        Quantity
      </label>
      <NumberField.Root className={NumberFieldStyle.NumberField} {...args}>
        <NumberField.Input className={NumberFieldStyle.Input} />
        <NumberField.IncrementTrigger className={NumberFieldStyle.IncrementTrigger}>
          +
        </NumberField.IncrementTrigger>
        <NumberField.DecrementTrigger className={NumberFieldStyle.DecrementTrigger}>
          -
        </NumberField.DecrementTrigger>
      </NumberField.Root>
    </div>
  ),
};
