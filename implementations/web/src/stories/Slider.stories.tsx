import type { Meta, StoryObj } from "@storybook/react";
import type { ComponentProps } from "react";
import { Slider } from "@base-ui/react/slider";
import { SliderStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Slider.Root> = {
  title: "Components/Slider",
  component: Slider.Root,
  argTypes: {
    defaultValue: {
      control: "object",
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

type Story = StoryObj<typeof Slider.Root>;

const SliderExample = ({
  label,
  range = false,
  ...props
}: ComponentProps<typeof Slider.Root> & { label: string; range?: boolean }) => (
  <Slider.Root className={SliderStyle.Slider} {...props}>
    <Slider.Label className={SliderStyle.Label}>{label}</Slider.Label>
    <Slider.Value className={SliderStyle.Value} />
    <Slider.Control className={SliderStyle.Control}>
      <Slider.Track className={SliderStyle.Track}>
        <Slider.Indicator className={SliderStyle.Indicator} />
        <Slider.Thumb className={SliderStyle.Thumb} index={0} />
        {range && <Slider.Thumb className={SliderStyle.Thumb} index={1} />}
      </Slider.Track>
    </Slider.Control>
  </Slider.Root>
);

export const Default: Story = {
  args: {
    defaultValue: 50,
    min: 0,
    max: 100,
  },
  render: (args) => <SliderExample {...args} label="Volume" />,
};

export const WithSteps: Story = {
  args: {
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 10,
  },
  render: (args) => <SliderExample {...args} label="Volume" />,
};

export const Range: Story = {
  args: {
    defaultValue: [25, 75],
    min: 0,
    max: 100,
  },
  render: (args) => <SliderExample {...args} label="Range" range />,
};

export const Disabled: Story = {
  args: {
    defaultValue: 50,
    min: 0,
    max: 100,
    disabled: true,
  },
  render: (args) => <SliderExample {...args} label="Disabled volume" />,
};

export const CustomRange: Story = {
  args: {
    defaultValue: 5,
    min: 1,
    max: 10,
    step: 1,
  },
  render: (args) => <SliderExample {...args} label="Rating" />,
};
