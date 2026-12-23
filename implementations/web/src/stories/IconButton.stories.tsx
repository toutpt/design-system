import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "storybook/test";
import { IconButton } from "@toutpt/lumen-react";

const meta: Meta<typeof IconButton> = {
  title: "React Components/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "quiet"],
      description: "Visual variant (default: secondary)",
    },
    "aria-label": { control: "text", description: "Accessible name (required)" },
    disabled: { control: "boolean", description: "Disabled state" },
    loading: { control: "boolean", description: "Loading state with spinner" },
  },
};

export default meta;

type Story = StoryObj<typeof IconButton>;

const TrashIcon = (
  <svg
    viewBox="0 0 20 20"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M3 5h14M8 5V3h4v2M5 5l1 12h8l1-12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const EditIcon = (
  <svg
    viewBox="0 0 20 20"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M13 3l4 4L7 17H3v-4L13 3z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const StarIcon = (
  <svg
    viewBox="0 0 20 20"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M10 2l2.5 5.5L18 8.5l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-1L10 2z" strokeLinejoin="round" />
  </svg>
);

export const Primary: Story = {
  args: { variant: "primary", "aria-label": "Delete item", children: TrashIcon },
};

export const Secondary: Story = {
  args: { variant: "secondary", "aria-label": "Edit item", children: EditIcon },
};

export const Quiet: Story = {
  args: { variant: "quiet", "aria-label": "Add to favorites", children: StarIcon },
};

export const Disabled: Story = {
  args: { variant: "primary", disabled: true, "aria-label": "Delete item", children: TrashIcon },
};

export const Loading: Story = {
  args: { variant: "primary", loading: true, "aria-label": "Saving", children: TrashIcon },
};

export const AllVariants: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll("button svg")).toHaveLength(5);
  },
  render: () => (
    <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
      <IconButton variant="primary" aria-label="Delete">
        {TrashIcon}
      </IconButton>
      <IconButton variant="secondary" aria-label="Edit">
        {EditIcon}
      </IconButton>
      <IconButton variant="quiet" aria-label="Favorite">
        {StarIcon}
      </IconButton>
      <IconButton variant="primary" aria-label="Delete" disabled>
        {TrashIcon}
      </IconButton>
      <IconButton variant="primary" aria-label="Saving" loading>
        {TrashIcon}
      </IconButton>
    </div>
  ),
};
