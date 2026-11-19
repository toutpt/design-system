import type { Meta, StoryObj } from "@storybook/react";
import { Link } from "@toutpt/lumen-react";

const meta: Meta<typeof Link> = {
  title: "React Components/Link",
  component: Link,
  tags: ["autodocs"],
  argTypes: {
    children: { control: "text", description: "Link text" },
    href: { control: "text", description: "Destination URL" },
    disabled: { control: "boolean", description: "Disabled state" },
    target: { control: "text", description: "Target attribute" },
  },
};

export default meta;

type Story = StoryObj<typeof Link>;

export const Default: Story = {
  args: { href: "https://example.com", children: "Visit example.com" },
};

export const OpensInNewTab: Story = {
  args: {
    href: "https://example.com",
    target: "_blank",
    rel: "noopener noreferrer",
    children: "Open in new tab",
  },
};

export const Disabled: Story = {
  args: { href: "https://example.com", disabled: true, children: "Unavailable link" },
};
