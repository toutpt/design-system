import type { Meta, StoryObj } from "@storybook/react";
import type { ComponentProps } from "react";
import { Meter } from "@base-ui/react/meter";
import { MeterStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Meter.Root> = {
  title: "Components/Meter",
  component: Meter.Root,
  argTypes: {
    value: {
      control: "number",
      description: "Current value",
      min: 0,
    },
    max: {
      control: "number",
      description: "Maximum value",
      min: 1,
    },
    min: {
      control: "number",
      description: "Minimum value",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Meter.Root>;

const MeterExample = ({
  label,
  ...props
}: ComponentProps<typeof Meter.Root> & { label: string }) => (
  <Meter.Root className={MeterStyle.Meter} {...props}>
    <Meter.Label className={MeterStyle.Label}>{label}</Meter.Label>
    <Meter.Track className={MeterStyle.Track}>
      <Meter.Indicator className={MeterStyle.Indicator} />
    </Meter.Track>
    <Meter.Value className={MeterStyle.Value} />
  </Meter.Root>
);

export const Default: Story = {
  args: {
    value: 50,
    max: 100,
  },
  render: (args) => <MeterExample {...args} label="Storage" />,
};

export const SeventyFivePercent: Story = {
  args: {
    value: 75,
    max: 100,
  },
  render: (args) => <MeterExample {...args} label="Performance" />,
};

export const LowValue: Story = {
  args: {
    value: 20,
    max: 100,
  },
  render: (args) => <MeterExample {...args} label="Battery" />,
};

export const HighValue: Story = {
  args: {
    value: 90,
    max: 100,
  },
  render: (args) => <MeterExample {...args} label="CPU" />,
};

export const MultipleMeters: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "300px" }}>
      <MeterExample label="Storage" value={65} max={100} />
      <MeterExample label="Battery" value={25} max={100} />
      <MeterExample label="CPU" value={85} max={100} />
    </div>
  ),
};
