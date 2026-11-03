import type { Meta, StoryObj } from "@storybook/react";
import type { ComponentProps } from "react";
import { Progress } from "@base-ui/react/progress";
import { ProgressStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Progress.Root> = {
  title: "Components/Progress",
  component: Progress.Root,
  argTypes: {
    value: {
      control: "number",
      description: "Current progress value",
      min: 0,
      max: 100,
    },
    max: {
      control: "number",
      description: "Maximum progress value",
      min: 1,
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Progress.Root>;

const ProgressExample = ({
  label,
  ...props
}: ComponentProps<typeof Progress.Root> & { label: string }) => (
  <Progress.Root className={ProgressStyle.Progress} {...props}>
    <Progress.Label className={ProgressStyle.Label}>{label}</Progress.Label>
    <Progress.Track className={ProgressStyle.Track}>
      <Progress.Indicator className={ProgressStyle.Indicator} />
    </Progress.Track>
    <Progress.Value className={ProgressStyle.Value} />
  </Progress.Root>
);

export const Default: Story = {
  args: {
    value: 50,
    max: 100,
  },
  render: (args) => <ProgressExample {...args} label="Progress" />,
};

export const ZeroProgress: Story = {
  args: {
    value: 0,
    max: 100,
  },
  render: (args) => <ProgressExample {...args} label="Progress" />,
};

export const FullProgress: Story = {
  args: {
    value: 100,
    max: 100,
  },
  render: (args) => <ProgressExample {...args} label="Progress" />,
};

export const CustomMax: Story = {
  args: {
    value: 75,
    max: 200,
  },
  render: (args) => <ProgressExample {...args} label="Custom progress" />,
};

export const MultipleProgressBars: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "300px" }}>
      <ProgressExample label="25%" value={25} max={100} />
      <ProgressExample label="50%" value={50} max={100} />
      <ProgressExample label="75%" value={75} max={100} />
      <ProgressExample label="100%" value={100} max={100} />
    </div>
  ),
};
