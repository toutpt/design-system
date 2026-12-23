import type { Meta, StoryObj } from "@storybook/react";
import { Radio, RadioGroup } from "@toutpt/lumen-react";

const meta: Meta<typeof RadioGroup> = {
  title: "React Components/Radio",
  component: RadioGroup,
  tags: ["autodocs"],
  argTypes: {
    legend: {
      control: "text",
      description: "Group label (legend; optional — use aria-label for an aria-label-only group)",
    },
    "aria-label": {
      control: "text",
      description: "Accessible name for the group when no legend is rendered",
    },
    defaultValue: { control: "text", description: "Initial selected value" },
    disabled: { control: "boolean", description: "Disable all options" },
  },
};

export default meta;

type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {
  args: { legend: "Notification frequency", defaultValue: "daily" },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio label="Immediately" value="immediate" />
      <Radio label="Daily digest" value="daily" />
      <Radio label="Weekly digest" value="weekly" />
    </RadioGroup>
  ),
};

export const WithDisabledOption: Story = {
  render: () => (
    <RadioGroup legend="Plan" defaultValue="pro">
      <Radio label="Free" value="free" />
      <Radio label="Pro" value="pro" />
      <Radio label="Enterprise (coming soon)" value="enterprise" disabled />
    </RadioGroup>
  ),
};

export const AllDisabled: Story = {
  render: () => (
    <RadioGroup legend="Delivery method" disabled defaultValue="standard">
      <Radio label="Standard" value="standard" />
      <Radio label="Express" value="express" />
    </RadioGroup>
  ),
};

export const AriaLabelOnly: Story = {
  render: () => (
    <RadioGroup aria-label="Notification frequency" defaultValue="daily">
      <Radio aria-label="Immediately" value="immediate" />
      <Radio aria-label="Daily digest" value="daily" />
      <Radio aria-label="Weekly digest" value="weekly" />
    </RadioGroup>
  ),
};
