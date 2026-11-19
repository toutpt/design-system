import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "@toutpt/lumen-react";

const meta: Meta<typeof Badge> = {
  title: "React Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    count: { control: "number", description: "Unread count (shows pill; >99 displays as 99+)" },
    dot: { control: "boolean", description: "Show a dot indicator instead of a count" },
  },
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Count: Story = {
  args: { count: 5 },
};

export const HighCount: Story = {
  args: { count: 150 },
};

export const Dot: Story = {
  args: { dot: true },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
        Inbox <Badge count={3} />
      </span>
      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
        Notifications <Badge count={120} />
      </span>
      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
        Updates <Badge dot />
      </span>
    </div>
  ),
};
