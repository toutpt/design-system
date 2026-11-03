import type { Meta, StoryObj } from "@storybook/react";
import { Meter } from "@base-ui/react/meter";
import { MeterStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Meter> = {
  title: "Components/Meter",
  component: Meter,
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
    low: {
      control: "number",
      description: "Low threshold value",
    },
    high: {
      control: "number",
      description: "High threshold value",
    },
    optimum: {
      control: "number",
      description: "Optimum value",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Meter size",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Meter>;

export const Default: Story = {
  args: {
    value: 50,
    max: 100,
  },
  render: (args) => (
    <Meter className={MeterStyle.Meter} {...args} />
  ),
};

export const WithThresholds: Story = {
  args: {
    value: 75,
    max: 100,
    low: 30,
    high: 80,
    optimum: 90,
  },
  render: (args) => (
    <Meter className={MeterStyle.Meter} {...args} />
  ),
};

export const LowValue: Story = {
  args: {
    value: 20,
    max: 100,
    low: 30,
    high: 80,
  },
  render: (args) => (
    <Meter className={MeterStyle.Meter} {...args} />
  ),
};

export const HighValue: Story = {
  args: {
    value: 90,
    max: 100,
    low: 30,
    high: 80,
  },
  render: (args) => (
    <Meter className={MeterStyle.Meter} {...args} />
  ),
};

export const MultipleMeters: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "300px" }}>
      <div>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>Storage: 65%</label>
        <Meter className={MeterStyle.Meter} value={65} max={100} />
      </div>
      <div>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>Battery: 25%</label>
        <Meter className={MeterStyle.Meter} value={25} max={100} low={30} high={80} />
      </div>
      <div>
        <label style={{ display: "block", marginBottom: "0.5rem" }}>CPU: 85%</label>
        <Meter className={MeterStyle.Meter} value={85} max={100} low={30} high={80} />
      </div>
    </div>
  ),
};
