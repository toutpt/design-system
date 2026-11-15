import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";

import { Banner } from "@toutpt/lumen-react";

const meta: Meta<typeof Banner> = {
  title: "React Components/Banner",
  component: Banner,
  argTypes: {
    variant: {
      control: "select",
      options: ["info", "success", "warning", "error"],
      description: "Banner variant",
    },
    children: {
      control: "text",
      description: "Banner text content",
    },
    onDismiss: {
      action: "dismiss",
      description: "Callback when dismiss button is clicked",
    },
    role: {
      control: "select",
      options: ["status", "alert"],
      description:
        "ARIA live-region role; defaults to alert for error, status for others",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Banner>;

/* Many banners are not dismissible; we disable onDismiss in these */
export const Info: Story = {
  args: {
    children: "This is an informational message.",
    variant: "info",
  },
  render: (args) => <Banner {...args} />,
};

export const Success: Story = {
  args: {
    children: "Action completed successfully.",
    variant: "success",
  },
  render: (args) => <Banner {...args} />,
};

export const Warning: Story = {
  args: {
    children: "Please review before proceeding.",
    variant: "warning",
  },
  render: (args) => <Banner {...args} />,
};

export const Error: Story = {
  args: {
    children: "Something went wrong.",
    variant: "error",
  },
  render: (args) => <Banner {...args} />,
};

/* Using a functional component for dismissible so we can manage state */
const DismissibleBanner = ({ initiallyVisible = true, ...props }: Partial<React.ComponentProps<typeof Banner>> & { initiallyVisible?: boolean }) => {
  const [visible, setVisible] = useState(initiallyVisible);
  if (!visible) return null;
  return <Banner {...props} onDismiss={() => setVisible(false)} />;
};

// Dismissible with info (non-urgent) -> uses role=status
const DismissibleInfo = () => (
  <DismissibleBanner variant="info">
    This alert can be dismissed. Click the X button.
  </DismissibleBanner>
);

// Dismissible with error (urgent) -> uses role=alert
const DismissibleError = () => (
  <DismissibleBanner variant="error">
    Critical error. Please resolve and dismiss.
  </DismissibleBanner>
);

export const Dismissible: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <DismissibleInfo />
      <DismissibleError />
    </div>
  ),
};

/* Showcase all variants side-by-side for the screenshot evidence */
export const AllVariants: Story = {
  args: {},
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        alignItems: "stretch",
      }}
    >
      <Banner variant="info">Neutral informational banner.</Banner>
      <Banner variant="success">Success banner.</Banner>
      <Banner variant="warning">Warning banner.</Banner>
      <Banner variant="error">Error banner.</Banner>
    </div>
  ),
};
