import type { Meta, StoryObj } from "@storybook/react";
import { Slider } from "@base-ui/react/slider";
import { SliderStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Slider> = {
  title: "Components/Slider",
  component: Slider,
  argTypes: {
    defaultValue: {
      control: "number",
      description: "Default slider value",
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
      description: "Whether the slider is disabled",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Slider>;

export const Default: Story = {
  args: {
    defaultValue: 50,
    min: 0,
    max: 100,
  },
  render: (args) => (
    <Slider className={SliderStyle.Slider} {...args} />
  ),
};

export const WithSteps: Story = {
  args: {
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 10,
  },
  render: (args) => (
    <Slider className={SliderStyle.Slider} {...args} />
  ),
};

export const Range: Story = {
  args: {
    defaultValue: [25, 75],
    min: 0,
    max: 100,
  },
  render: (args) => (
    <Slider className={SliderStyle.Slider} {...args} />
  ),
};

export const Disabled: Story = {
  args: {
    defaultValue: 50,
    min: 0,
    max: 100,
    disabled: true,
  },
  render: (args) => (
    <Slider className={SliderStyle.Slider} {...args} />
  ),
};

export const CustomRange: Story = {
  args: {
    defaultValue: 5,
    min: 1,
    max: 10,
    step: 1,
  },
  render: (args) => (
    <Slider className={SliderStyle.Slider} {...args} />
  ),
};
