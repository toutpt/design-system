import type { Meta, StoryObj } from "@storybook/react";
import { Progress } from "@base-ui/react/progress";
import { ProgressStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Progress> = {
  title: "Components/Progress",
  component: Progress,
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
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Progress bar size",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  args: {
    value: 50,
    max: 100,
  },
  render: (args) => (
    <Progress className={ProgressStyle.Progress} {...args} />
  ),
};

export const ZeroProgress: Story = {
  args: {
    value: 0,
    max: 100,
  },
  render: (args) => (
    <Progress className={ProgressStyle.Progress} {...args} />
  ),
};

export const FullProgress: Story = {
  args: {
    value: 100,
    max: 100,
  },
  render: (args) => (
    <Progress className={ProgressStyle.Progress} {...args} />
  ),
};

export const CustomMax: Story = {
  args: {
    value: 75,
    max: 200,
  },
  render: (args) => (
    <Progress className={ProgressStyle.Progress} {...args} />
  ),
};

export const MultipleProgressBars: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "300px" }}>
      <div>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>25%</label>
        <Progress className={ProgressStyle.Progress} value={25} max={100} />
      </div>
      <div>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>50%</label>
        <Progress className={ProgressStyle.Progress} value={50} max={100} />
      </div>
      <div>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>75%</label>
        <Progress className={ProgressStyle.Progress} value={75} max={100} />
      </div>
      <div>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>100%</label>
        <Progress className={ProgressStyle.Progress} value={100} max={100} />
      </div>
    </div>
  ),
};
