import type { Meta, StoryObj } from "@storybook/react";
import { StatusDot } from "@toutpt/lumen-react";

const meta: Meta<typeof StatusDot> = {
  title: "React Components/StatusDot",
  component: StatusDot,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["success", "alert", "info", "warning"],
      description: "State the dot communicates (success, alert, info, warning)",
    },
    label: {
      control: "text",
      description: "Accessible name of the state; when omitted the dot is decorative",
    },
  },
};

export default meta;

type Story = StoryObj<typeof StatusDot>;

export const Success: Story = {
  args: { variant: "success", label: "Online" },
};

export const Alert: Story = {
  args: { variant: "alert", label: "Alert" },
};

export const Info: Story = {
  args: { variant: "info", label: "New" },
};

export const Warning: Story = {
  args: { variant: "warning", label: "Warning" },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
        <StatusDot variant="success" /> Online
      </span>
      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
        <StatusDot variant="alert" /> Alert
      </span>
      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
        <StatusDot variant="info" /> New
      </span>
      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
        <StatusDot variant="warning" /> Warning
      </span>
    </div>
  ),
};
