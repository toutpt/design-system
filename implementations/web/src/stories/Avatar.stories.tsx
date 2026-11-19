import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "@toutpt/lumen-react";

const meta: Meta<typeof Avatar> = {
  title: "React Components/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  argTypes: {
    name: { control: "text", description: "Full name (used for initials and accessible name)" },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Visual size (sm=24px, md=32px, lg=48px)",
    },
    src: { control: "text", description: "Image URL" },
    alt: { control: "text", description: "Alt text for the image" },
  },
};

export default meta;

type Story = StoryObj<typeof Avatar>;

export const Initials: Story = {
  args: { name: "Ada Lovelace", size: "md" },
};

export const Small: Story = {
  args: { name: "Grace Hopper", size: "sm" },
};

export const Large: Story = {
  args: { name: "Alan Turing", size: "lg" },
};

export const WithImage: Story = {
  args: {
    name: "Ada Lovelace",
    src: "https://i.pravatar.cc/96?img=47",
    alt: "Portrait of Ada Lovelace",
    size: "md",
  },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <Avatar name="Ada Lovelace" size="sm" />
      <Avatar name="Ada Lovelace" size="md" />
      <Avatar name="Ada Lovelace" size="lg" />
    </div>
  ),
};
