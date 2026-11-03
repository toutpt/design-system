import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "@base-ui/react/avatar";
import { AvatarStyle } from "@toutpt/lumen-baseui-css";

const meta: Meta = {
  title: "Components/Avatar",
  component: Avatar.Root,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj;

const AvatarExample = ({
  fallback,
  src,
  alt,
  size,
}: {
  fallback: string;
  src?: string;
  alt: string;
  size?: "sm" | "md" | "lg";
}) => (
  <Avatar.Root className={AvatarStyle.Avatar} data-size={size}>
    {src && <Avatar.Image className={AvatarStyle.Image} src={src} alt={alt} />}
    <Avatar.Fallback className={AvatarStyle.Fallback}>{fallback}</Avatar.Fallback>
  </Avatar.Root>
);

export const Default: Story = {
  render: () => <AvatarExample alt="User avatar" fallback="AB" />,
};

export const WithImage: Story = {
  render: () => (
    <AvatarExample
      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
      alt="User with image"
      fallback="JD"
    />
  ),
};

export const WithFallback: Story = {
  render: () => <AvatarExample alt="User without image" fallback="X" />,
};

export const MultipleAvatars: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <AvatarExample alt="User 1" fallback="A" size="sm" />
      <AvatarExample alt="User 2" fallback="B" />
      <AvatarExample alt="User 3" fallback="C" size="lg" />
      <AvatarExample
        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
        alt="User with photo"
        fallback="P"
      />
    </div>
  ),
};
