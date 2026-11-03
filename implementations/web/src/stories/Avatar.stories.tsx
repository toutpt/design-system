import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "@base-ui/react/avatar";
import { AvatarStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta<typeof Avatar> = {
  title: "Components/Avatar",
  component: Avatar,
  argTypes: {
    src: {
      control: "text",
      description: "Image source URL",
    },
    alt: {
      control: "text",
      description: "Alternative text",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Avatar size",
    },
    fallback: {
      control: "text",
      description: "Fallback text when image fails to load",
    },
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
  args: {
    alt: "User avatar",
    fallback: "AB",
  },
  render: (args) => (
    <Avatar className={AvatarStyle.Avatar} {...args} />
  ),
};

export const WithImage: Story = {
  args: {
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    alt: "User with image",
    fallback: "JD",
  },
  render: (args) => (
    <Avatar className={AvatarStyle.Avatar} {...args} />
  ),
};

export const WithFallback: Story = {
  args: {
    alt: "User without image",
    fallback: "X",
  },
  render: (args) => (
    <Avatar className={AvatarStyle.Avatar} {...args} />
  ),
};

export const MultipleAvatars: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <Avatar 
        className={AvatarStyle.Avatar} 
        alt="User 1"
        fallback="A"
        data-size="sm"
      />
      <Avatar 
        className={AvatarStyle.Avatar} 
        alt="User 2"
        fallback="B"
      />
      <Avatar 
        className={AvatarStyle.Avatar} 
        alt="User 3"
        fallback="C"
        data-size="lg"
      />
      <Avatar 
        className={AvatarStyle.Avatar} 
        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
        alt="User with photo"
        fallback="P"
      />
    </div>
  ),
};
