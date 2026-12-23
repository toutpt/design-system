import type { Meta, StoryObj } from "@storybook/react";
import { EmptyState, Button } from "@toutpt/lumen-react";

const meta: Meta<typeof EmptyState> = {
  title: "React Components/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text", description: "Headline of the empty state" },
    children: { control: "text", description: "Description text" },
  },
};

export default meta;

type Story = StoryObj<typeof EmptyState>;

export const Basic: Story = {
  args: {
    title: "No messages yet",
    children: "When you receive a new message, it will appear here.",
  },
  render: (args) => (
    <div style={{ maxWidth: "400px" }}>
      <EmptyState {...args} />
    </div>
  ),
};

export const WithAction: Story = {
  render: () => (
    <div style={{ maxWidth: "400px" }}>
      <EmptyState
        title="No projects found"
        action={<Button variant="primary">Create project</Button>}
      >
        Get started by creating your first project.
      </EmptyState>
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div style={{ maxWidth: "400px" }}>
      <EmptyState
        icon={
          <svg
            viewBox="0 0 48 48"
            width="48"
            height="48"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="6" y="10" width="36" height="28" rx="4" />
            <path d="M6 18l18 12 18-12" />
          </svg>
        }
        title="Inbox zero"
        action={<Button variant="secondary">Refresh</Button>}
      >
        All caught up. Enjoy your day.
      </EmptyState>
    </div>
  ),
};
