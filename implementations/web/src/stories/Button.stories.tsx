import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@toutpt/lumen-react";

const meta: Meta<typeof Button> = {
  title: "React Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "tertiary",
        "primary-destructive",
        "secondary-destructive",
      ],
      description: "Visual variant (default: primary)",
    },
    loading: { control: "boolean", description: "Loading state with spinner" },
    disabled: { control: "boolean", description: "Disabled state" },
    children: { control: "text", description: "Button label" },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { variant: "primary", children: "Save changes" },
};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Cancel" },
};

export const Tertiary: Story = {
  args: { variant: "tertiary", children: "Learn more" },
};

export const PrimaryDestructive: Story = {
  args: { variant: "primary-destructive", children: "Delete account" },
};

export const SecondaryDestructive: Story = {
  args: { variant: "secondary-destructive", children: "Delete" },
};

export const Loading: Story = {
  args: { variant: "primary", loading: true, children: "Saving..." },
};

export const Disabled: Story = {
  args: { variant: "primary", disabled: true, children: "Unavailable" },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="tertiary">Tertiary</Button>
      <Button variant="primary-destructive">Delete account</Button>
      <Button variant="secondary-destructive">Delete</Button>
      <Button variant="primary" loading>Loading</Button>
      <Button variant="primary" disabled>Disabled</Button>
    </div>
  ),
};
